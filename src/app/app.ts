import { Component } from '@angular/core';
import { TimelineStep } from './models/timeline-step.model';
import { Timeline } from './timeline/timeline';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DragDropModule } from '@angular/cdk/drag-drop';
 
@Component({
  selector: 'app-root',
  imports: [Timeline,FormsModule,CommonModule,DragDropModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

   projectSteps: TimelineStep[] = [
 
    {
      id: 1,
      title: 'Account Setup',
      description: 'Create user account',
      status: 'Current',
      isEditing: false,
      isExpanded: false
    },
 
    {
      id: 2,
      title: 'Document Upload',
      description: 'Upload the Documents for verification',
      status: 'Upcoming',
      isEditing: false,
      isExpanded: false
    },
 
    {
      id: 3,
      title: 'Final Declaration',
      description: 'Declaration`',
      status: 'Upcoming',
      isEditing: false,
      isExpanded: false
    }
 
  ];
  onDelete(id:number){
    console.log('Deletd step id:',id)
  }
  onSelect(step:TimelineStep){
    console.log('Selected step :',step)
  }
}
 