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
 
}
