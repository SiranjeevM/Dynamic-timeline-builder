export interface TimelineStep {
  id: number;
  title: string; 
  description: string;
  status: string;
  isEditing: boolean;
  isExpanded: boolean;
  errorMessage?:string;
  

  tempTitle?:string;
  tempDescription?:string;
}
 