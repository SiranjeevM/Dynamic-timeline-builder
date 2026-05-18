import { Injectable } from '@angular/core';
import { TimelineStep } from '../models/timeline-step.model';

@Injectable({
  providedIn: 'root',
})
export class TimelineWorkflow {
  private storageKey="timeline-workflow";
  
  completeStep(timelineSteps:TimelineStep[],currentStep:TimelineStep):TimelineStep[]{
    const CurrentIndex=timelineSteps.findIndex(step=>step.id===currentStep.id);
    if(CurrentIndex===-1){
      return timelineSteps;
    }
    timelineSteps[CurrentIndex].status='Completed';
    const nexStep=timelineSteps[CurrentIndex+1];
    if(nexStep){
      nexStep.status='Current';
    }
    return timelineSteps;
  }

  validateStep(step:TimelineStep):boolean{
    if (step.description.trim()==="")
    {
      step.errorMessage="Description required"
      return false
    }
    step.errorMessage="";
    return true;
  }

  goToPreviousStep(timelineSteps:TimelineStep[],currentStep:TimelineStep):TimelineStep[]{
    const currentIndex=timelineSteps.findIndex(step=>step.id===currentStep.id);
    if (currentIndex<=0){
      return timelineSteps;
    }
    timelineSteps[currentIndex].status="Upcoming";
    timelineSteps[currentIndex-1].status="Current";
    return timelineSteps;
  }

  resetWorkFlow(timelineSteps:TimelineStep[]):TimelineStep[]{
    return timelineSteps.map((step,index)=>{
      step.status=index===0?'Current':'Upcoming';
      step.errorMessage='';
      return step;
    })
  }

  saveWorkflow(timelineSteps:TimelineStep[]){
    localStorage.setItem(
      this.storageKey,JSON.stringify(timelineSteps)
    );
  }

  loadWorkFlow():TimelineStep[]{
    const saveWorkflow=localStorage.getItem(this.storageKey);
    if(!saveWorkflow){
      return [];
    }
    return JSON.parse(saveWorkflow)
  }

  insertStep(timelineSteps: TimelineStep[],targetStepId: number,newStep: TimelineStep,position: 'before' | 'after'): TimelineStep[] {

    const targetIndex =timelineSteps.findIndex(step => step.id === targetStepId);
    if (targetIndex === -1) {
      return timelineSteps;
    }

    const insertIndex =position === 'before'? targetIndex: targetIndex + 1;
    timelineSteps.splice(insertIndex,0,newStep);

    this.updateStatusAfterInsert(timelineSteps,insertIndex);
    return timelineSteps;
  }

  private updateStatusAfterInsert(timelineSteps: TimelineStep[],insertedIndex: number): void {

    const insertedBeforeFirstStep =insertedIndex === 0;
    const previousStep =timelineSteps[insertedIndex - 1];
    const insertedInsideCompletedFlow =
      previousStep &&
      previousStep.status === 'Completed';

    if (insertedBeforeFirstStep ||insertedInsideCompletedFlow) {
      timelineSteps.forEach(
        (step, index) => {
          if (index < insertedIndex) {
            step.status = 'Completed';
          } else if (index === insertedIndex) {
            step.status = 'Current';
          } else {
            step.status = 'Upcoming';
          }
          step.errorMessage = '';
        }
      );
      return;
    }

    timelineSteps[insertedIndex].status =
      'Upcoming';
  }

  deleteStep(timelineSteps: TimelineStep[],stepId: number): TimelineStep[] {

    const deletedIndex =timelineSteps.findIndex(step => step.id === stepId);
    if (deletedIndex === -1) {
      return timelineSteps;
    }

    const deletedStep =timelineSteps[deletedIndex];
    timelineSteps.splice(deletedIndex,1);

    if (timelineSteps.length === 0) {
      return timelineSteps;
    }

    if (deletedStep.status === 'Current') {
      const nextStep =timelineSteps[deletedIndex];
      if (nextStep) {
        nextStep.status = 'Current';
      } else {
        timelineSteps[timelineSteps.length - 1].status ='Current';
      }
    }

    this.ensureOneCurrentStep(timelineSteps);
    return timelineSteps;
  }

  private ensureOneCurrentStep(timelineSteps: TimelineStep[]): void {
    const hasCurrent =
    timelineSteps.some(step => step.status === 'Current');
    if (hasCurrent) {
      return;
    }
    const firstUpcomingStep =timelineSteps.find(step => step.status === 'Upcoming');
    if (firstUpcomingStep) {
      firstUpcomingStep.status = 'Current';
      return;
    }

    timelineSteps[timelineSteps.length - 1].status ='Current';
  }
 
}
