/**
 * Stockage des fichiers hors PostgreSQL. Cloudflare R2 (API S3) quand ses
 * identifiants sont configurés ; sinon, hors production, un dossier local.
 * Les objets sont privés : l'API les sert elle-même (ex. `GET /avatars/:f`).
 */
import { createReadStream } from "node:fs";
import { mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Readable } from "node:stream";
import {
  DeleteObjectCommand,
  GetObjectCommand,
  NoSuchKey,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { storage as config, r2Configured } from "../config/env.js";

export type StoredObject = { body: Buffer; contentType: string };

/** Objet lu en flux, pour les fichiers volumineux (documents). */
export type StoredStream = { stream: Readable; size: number | null };

type Driver = {
  put(key: string, body: Buffer, contentType: string): Promise<void>;
  get(key: string): Promise<StoredObject | null>;
  stream(key: string): Promise<StoredStream | null>;
  delete(key: string): Promise<void>;
};

/** Clés produites par l'API uniquement : `dossier/fichier.ext`, sans `..`. */
const KEY_PATTERN = /^[a-z]+(?:\/[A-Za-z0-9_-]+)+\.[a-z0-9]+$/;

const CONTENT_TYPES: Record<string, string> = {
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".pdf": "application/pdf",
};

function assertKey(key: string): void {
  if (!KEY_PATTERN.test(key)) {
    throw new Error(`Clé de stockage invalide : ${key}`);
  }
}

function r2Driver(): Driver {
  const client = new S3Client({
    region: config.r2.region,
    endpoint: `https://${config.r2.accountId}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: config.r2.accessKeyId,
      secretAccessKey: config.r2.secretAccessKey,
    },
  });
  const Bucket = config.r2.bucket;

  return {
    async put(key, body, contentType) {
      await client.send(
        new PutObjectCommand({
          Bucket,
          Key: key,
          Body: body,
          ContentType: contentType,
        }),
      );
    },
    async get(key) {
      try {
        const res = await client.send(
          new GetObjectCommand({ Bucket, Key: key }),
        );

        if (!res.Body) {
          return null;
        }

        return {
          body: Buffer.from(await res.Body.transformToByteArray()),
          contentType: res.ContentType ?? "application/octet-stream",
        };
      } catch (error) {
        if (error instanceof NoSuchKey) {
          return null;
        }

        throw error;
      }
    },
    async stream(key) {
      try {
        const res = await client.send(
          new GetObjectCommand({ Bucket, Key: key }),
        );

        if (!res.Body) {
          return null;
        }

        return {
          stream: res.Body as Readable,
          size: res.ContentLength ?? null,
        };
      } catch (error) {
        if (error instanceof NoSuchKey) {
          return null;
        }

        throw error;
      }
    },
    async delete(key) {
      await client.send(new DeleteObjectCommand({ Bucket, Key: key }));
    },
  };
}

function localDriver(root: string): Driver {
  const resolve = (key: string) => path.join(root, ...key.split("/"));

  return {
    async put(key, body) {
      const file = resolve(key);
      await mkdir(path.dirname(file), { recursive: true });
      await writeFile(file, body);
    },
    async get(key) {
      try {
        return {
          body: await readFile(resolve(key)),
          contentType:
            CONTENT_TYPES[path.extname(key)] ?? "application/octet-stream",
        };
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code === "ENOENT") {
          return null;
        }

        throw error;
      }
    },
    async stream(key) {
      try {
        const file = resolve(key);
        const { size } = await stat(file);
        return { stream: createReadStream(file), size };
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code === "ENOENT") {
          return null;
        }

        throw error;
      }
    },
    async delete(key) {
      await rm(resolve(key), { force: true });
    },
  };
}

let driver: Driver | undefined;

function getDriver(): Driver {
  driver ??= r2Configured
    ? r2Driver()
    : localDriver(path.resolve(config.localDir));
  return driver;
}

export async function putObject(
  key: string,
  body: Buffer,
  contentType: string,
): Promise<void> {
  assertKey(key);
  await getDriver().put(key, body, contentType);
}

export async function getObject(key: string): Promise<StoredObject | null> {
  assertKey(key);
  return getDriver().get(key);
}

export async function streamObject(key: string): Promise<StoredStream | null> {
  assertKey(key);
  return getDriver().stream(key);
}

export async function deleteObject(key: string): Promise<void> {
  assertKey(key);
  await getDriver().delete(key);
}

/** Suppression sans échec bloquant : un objet orphelin vaut mieux qu'une erreur 500. */
export async function deleteObjectQuietly(key: string): Promise<void> {
  try {
    await deleteObject(key);
  } catch (error) {
    console.error(`Suppression du fichier ${key} impossible`, error);
  }
}
