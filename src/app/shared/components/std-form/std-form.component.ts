import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Istd } from '../../models/std';

@Component({
  selector: 'app-std-form',
  templateUrl: './std-form.component.html',
  styleUrls: ['./std-form.component.scss']
})
export class StdFormComponent implements OnInit, OnChanges {

  @ViewChild('fname') fname !: ElementRef
  @ViewChild('lname') lname !: ElementRef
  @ViewChild('email') email !: ElementRef
  @ViewChild('contact') contact !: ElementRef
  @ViewChild('isActive') isActive !: ElementRef

  @Output() emitNewStd : EventEmitter<Istd> = new EventEmitter<Istd>()
   @Output() emitupdateStd : EventEmitter<Istd> = new EventEmitter<Istd>()
  @Input()  editstdObj !: Istd

  constructor() { }
  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    let val = changes['editstdObj'].currentValue
    if(val){
      this.isInEditMode = true
      this.fname.nativeElement.value = this.editstdObj.fname
      this.lname.nativeElement.value = this.editstdObj.lname
      this.email.nativeElement.value = this.editstdObj.email
      this.contact.nativeElement.value = this.editstdObj.contact
      this.isActive.nativeElement.value = this.editstdObj.isActive

    }
  }

  isInEditMode: boolean = false

  //  fnameVal = this.fname.nativeElement.value;
  //  lnameVal = this.lname.nativeElement.value;
  //  emailVal = this.email.nativeElement.value;
  //  contactVal = this.contact.nativeElement.value;
  //  isActiveVal = this.isActive.nativeElement.value;


  onAdd() {
    let fnameVal = this.fname.nativeElement.value;
   let lnameVal = this.lname.nativeElement.value;
   let emailVal = this.email.nativeElement.value;
   let contactVal = this.contact.nativeElement.value;
   let isActiveVal = this.isActive.nativeElement.value === 'true'? true : false
    if(fnameVal.length > 0 && lnameVal.length > 0 && emailVal.length > 0 && contactVal.length > 0){
      let newStd : Istd = {
        fname : fnameVal,
        lname : lnameVal,
        email : emailVal,
        contact : contactVal,
        isActive : isActiveVal,
        stdId : Date.now().toString()
      }
      console.log(newStd);
    
      this.emitNewStd.emit(newStd)
      this.fname.nativeElement.value = ''
      this.lname.nativeElement.value = ''
      this.email.nativeElement.value = ''
      this.contact.nativeElement.value = ''
      this.isActive.nativeElement.value = true


    }
   
  }

  onUpdate(){
    let updateStd : Istd = {
      fname : this.fname.nativeElement.value,
      lname : this.lname.nativeElement.value,
      contact : this.contact.nativeElement.value,
      email : this.email.nativeElement.value,
      isActive : this.isActive.nativeElement.value,
      stdId: this.editstdObj.stdId
    }
    this.emitupdateStd.emit(updateStd)
      this.fname.nativeElement.value = ''
      this.lname.nativeElement.value = ''
      this.email.nativeElement.value = ''
      this.contact.nativeElement.value = ''
      this.isActive.nativeElement.value = true
      this.isInEditMode = true


  }

 
}
