import { ipcClient } from '@/services/ipcClient';
import type { IpcResult } from '@/types/Ipc';
import type {
  ConsumptionRecord,
  IssueSpareInput,
  Spare,
  SpareInput,
  SpareListParams,
  SpareListResult,
} from '@/types/Spare';
import type { AuthActor } from '@/types/User';

class InventoryService {
  async list(params: SpareListParams): Promise<IpcResult<SpareListResult>> {
    return ipcClient.invoke(() => window.electronAPI!.inventory.list<SpareListResult>(params));
  }

  async getById(id: string): Promise<IpcResult<Spare>> {
    return ipcClient.invoke(() => window.electronAPI!.inventory.getById<Spare>(id));
  }

  async create(input: SpareInput, actor: AuthActor): Promise<IpcResult<Spare>> {
    return ipcClient.invoke(() => window.electronAPI!.inventory.create<Spare>({ input, actor }));
  }

  async update(id: string, input: SpareInput, actor: AuthActor): Promise<IpcResult<Spare>> {
    return ipcClient.invoke(() =>
      window.electronAPI!.inventory.update<Spare>({ id, input, actor }),
    );
  }

  async delete(id: string, actor: AuthActor): Promise<IpcResult<null>> {
    return ipcClient.invoke(() => window.electronAPI!.inventory.delete({ id, actor }));
  }

  async issue(input: IssueSpareInput): Promise<IpcResult<ConsumptionRecord>> {
    return ipcClient.invoke(() => window.electronAPI!.inventory.issue<ConsumptionRecord>(input));
  }

  async listAvailable(): Promise<IpcResult<Spare[]>> {
    return ipcClient.invoke(() => window.electronAPI!.inventory.listAvailable<Spare[]>());
  }
}

export const inventoryService = new InventoryService();
