// ts/types/types.ts

export interface Column {
  name: string;
  dataType: string;
  description: string;
}

export interface Table {
  name: string;
  description?: string;
  size?: number;
  columns: Column[];
}

export interface Dataset {
  summary: {
    title: string;
    populationSize?: number;
    keywords: string[] | string;
    dataCustodian?: { name: string };
    publisher?: { name: string };
    abstract?: string;
  };
  documentation?: {
    description: string;
  };
  structuralMetadata?: {
    tables: Table[];
  };
  datasetFilters: Array<{
    primaryGroup: string;
    category: string;
    label: string;
    description?: string;
  }>;
  // Add other required fields here based on your full JSON structure
}