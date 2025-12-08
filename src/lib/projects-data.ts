import data from './projects-data.json';

export type Project = {
  id: string;
  title: string;
  beforeImageUrl: string;
  beforeImageHint: string;
  afterImageUrl: string;
  afterImageHint: string;
  dialogImageUrl?: string;
};

export const projects: Project[] = data.projects;
