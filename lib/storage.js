import fs from "node:fs/promises";
import path from "node:path";
import { list, put } from "@vercel/blob";

const localDir = path.join(process.cwd(), "data", "responses");

async function saveLocally(submission) {
  await fs.mkdir(localDir, { recursive: true });
  const filePath = path.join(localDir, `${submission.id}.json`);
  await fs.writeFile(filePath, JSON.stringify(submission, null, 2), "utf8");
  return { driver: "local", filePath };
}

async function saveToBlob(submission) {
  const blob = await put(`survey-responses/${submission.id}.json`, JSON.stringify(submission, null, 2), {
    access: "private",
    addRandomSuffix: false,
    contentType: "application/json",
    token: process.env.BLOB_READ_WRITE_TOKEN
  });

  return { driver: "blob", url: blob.url };
}

export async function saveSubmission(submission) {
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    return saveToBlob(submission);
  }

  return saveLocally(submission);
}

async function listLocalSubmissions() {
  try {
    const files = await fs.readdir(localDir);
    const jsonFiles = files.filter((file) => file.endsWith(".json")).sort();
    const submissions = await Promise.all(
      jsonFiles.map(async (file) => {
        const content = await fs.readFile(path.join(localDir, file), "utf8");
        return JSON.parse(content);
      })
    );

    return submissions;
  } catch {
    return [];
  }
}

async function listBlobSubmissions() {
  const { blobs } = await list({
    prefix: "survey-responses/",
    token: process.env.BLOB_READ_WRITE_TOKEN
  });

  const submissions = (
    await Promise.all(
      blobs
        .filter((blob) => blob.pathname.endsWith(".json"))
        .map(async (blob) => {
          try {
            return await fetchBlobJson(blob);
          } catch (error) {
            console.error(`[storage] failed to read blob: ${blob.pathname}`, error);
            return null;
          }
        })
    )
  ).filter(Boolean);

  return submissions.sort((a, b) => String(a.submittedAt).localeCompare(String(b.submittedAt)));
}

export async function listSubmissions() {
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    return listBlobSubmissions();
  }

  return listLocalSubmissions();
}

async function getLocalSubmissionById(id) {
  try {
    const content = await fs.readFile(path.join(localDir, `${id}.json`), "utf8");
    return JSON.parse(content);
  } catch {
    return null;
  }
}

async function getBlobSubmissionById(id) {
  const targetPath = `survey-responses/${id}.json`;
  const { blobs } = await list({
    prefix: targetPath,
    token: process.env.BLOB_READ_WRITE_TOKEN
  });
  const target = blobs.find((blob) => blob.pathname === targetPath);

  if (!target) {
    return null;
  }

  try {
    return await fetchBlobJson(target);
  } catch (error) {
    console.error(`[storage] failed to read blob by id: ${targetPath}`, error);
    return null;
  }
}

export async function getSubmissionById(id) {
  if (!id) {
    return null;
  }

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    return getBlobSubmissionById(id);
  }

  return getLocalSubmissionById(id);
}

async function fetchBlobJson(blob) {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  const readUrls = [blob.downloadUrl, blob.url].filter(Boolean);

  for (const url of readUrls) {
    const useAuthHeader = url === blob.url && Boolean(token);

    const response = await fetch(url, useAuthHeader ? { headers: { Authorization: `Bearer ${token}` } } : undefined);
    if (response.ok) {
      return response.json();
    }
  }

  throw new Error(`Unable to fetch blob JSON: ${blob.pathname}`);
}
