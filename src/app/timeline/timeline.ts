import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TimelineStep } from '../models/timeline-step.model';
import { TimelineWorkflow } from '../services/timeline-workflow';
 
@Component({
  selector: 'app-timeline',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './timeline.html',
  styleUrls: ['./timeline.css']
})
export class Timeline {
  @Input() timelineSteps:TimelineStep[]=[];
  @Input() layout:string='vertical';
  @Output() stepDeleted=new EventEmitter<number>();
  @Output() stepSelected=new EventEmitter<TimelineStep>();

  constructor(private workflowService:TimelineWorkflow){}

  title = '';
  description = ''
  statusupdate='';
  insertTitle = '';
  insertDescription = '';
  insertTargetStepId: number | null = null;
  insertPosition: 'before' | 'after' = 'after';
 
  addStep(): void {
    if (this.title.trim() === '' || this.description.trim() === '') {
      return;
    }

    const allStepsCompleted =
      this.timelineSteps.length > 0 &&
      this.timelineSteps.every(step => step.status === 'Completed');

    const newStep: TimelineStep = {
      id: Date.now(),
      title: this.title,
      description: this.description,
      status:
        this.timelineSteps.length === 0 || allStepsCompleted
          ? 'Current'
          : 'Upcoming',
      isEditing: false,
      isExpanded: false
    };

    this.timelineSteps.push(newStep);

    this.title = '';
    this.description = '';
  }
 
  deleteStep(id: number): void {

    this.timelineSteps =this.workflowService.deleteStep(this.timelineSteps,id);
    this.stepDeleted.emit(id);

  }

  selectStep(step:TimelineStep):void {
    this.stepSelected.emit(step);
  }
 
  toggleEdit(step: TimelineStep): void {
    step.isEditing = true;
    step.tempTitle = step.title;
    step.tempDescription = step.description;
  }
  saveStep(step: TimelineStep): void {
    step.title = step.tempTitle!;
    step.description = step.tempDescription!;
    step.isEditing = false;
  }
  cancelEdit(step: TimelineStep): void {
    step.isEditing = false;
    step.tempTitle = '';
    step.tempDescription = '';
  }
 
  toggleExpand(step: TimelineStep): void {
    step.isExpanded = !step.isExpanded;
  }
 
  getStatusClass(status: string): string {
    if (status === 'Completed') {
      return 'completed';
    }
    if (status === 'Current') {
      return 'current';
    }
    return 'upcoming';
  }
  completeStep(step:TimelineStep):void{
    const isValid=this.workflowService.validateStep(step);
    if(!isValid){
      return
    }
    this.timelineSteps=this.workflowService.completeStep(this.timelineSteps,step);
  }

  goToPreviousStep(step:TimelineStep){
    this.timelineSteps=this.workflowService.goToPreviousStep(this.timelineSteps,step);
  }

  resetWorkFlow(){
    this.timelineSteps=this.workflowService.resetWorkFlow(this.timelineSteps);
  }

  openInsertForm(stepId: number,position: 'before' | 'after'): void {
    this.insertTargetStepId = stepId;
    this.insertPosition = position;
    this.insertTitle = '';
    this.insertDescription = '';
  }

  insertStep(): void {

    if (
      this.insertTargetStepId === null ||
      this.insertTitle.trim() === '' ||
      this.insertDescription.trim() === ''
    ) {
      return;
    }

    const newStep: TimelineStep = {
      id: Date.now(),
      title: this.insertTitle,
      description: this.insertDescription,
      status: 'Upcoming',
      isEditing: false,
      isExpanded: false,
      errorMessage: ''
    };

    this.timelineSteps =
      this.workflowService.insertStep(
        this.timelineSteps,
        this.insertTargetStepId,
        newStep,
        this.insertPosition
      );

    this.cancelInsert();
  }

  cancelInsert(): void {
    this.insertTargetStepId = null;
    this.insertTitle = '';
    this.insertDescription = '';
    this.insertPosition = 'after';
  }

  toggleLayout():void{
    this.layout=this.layout==='vertical'?'horizontal':'vertical';
  }
}
 