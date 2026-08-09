import { StorageProviderInterface } from "../abstract/storage-provider";
import { LocalStorageProvider } from "../providers/local-storage-provider";
import { R2StorageProvider } from "../providers/r2-storage-provider";
import { env } from "@/config/env";

export function getStorageProvider(): StorageProviderInterface {
  switch (env.STORAGE_PROVIDER) {
    case "r2":
      return new R2StorageProvider();
    case "local":
    default:
      return new LocalStorageProvider();
  }
}
