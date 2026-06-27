import { ipcClient } from '@/services/ipcClient';
import type { SearchResultItem } from '@/types/Search';
import type { IpcResult } from '@/types/Ipc';

class SearchService {
  async globalSearch(query: string): Promise<IpcResult<SearchResultItem[]>> {
    return ipcClient.invoke(() => window.electronAPI!.search.global<SearchResultItem[]>(query));
  }
}

export const searchService = new SearchService();
