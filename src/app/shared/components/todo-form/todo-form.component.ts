import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Itodo } from '../../models/todo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit, OnChanges {
  isInEditMode : boolean = false

  constructor() { }
  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    let val = changes['editTodo'].currentValue
    if(val){
      this.isInEditMode= true
       this.todoitem.nativeElement.value = this.editTodo.todoItem
    }
  }

  @Input() editTodo !: Itodo
  @Output() emitnewTodo : EventEmitter<Itodo> = new EventEmitter<Itodo>()
   @Output() emitUpdateTodo : EventEmitter<Itodo> = new EventEmitter<Itodo>()
  @ViewChild('todoitem') todoitem !: ElementRef

  addTodo(){
    let todoitemVal = this.todoitem.nativeElement.value
    if(todoitemVal.length > 0 ){
      let newTodo : Itodo = {
        todoItem: todoitemVal,
        todoId : Date.now().toString()
      }

      this.emitnewTodo.emit(newTodo)
       this.todoitem.nativeElement.value = ''
    }
  }

  onUpdate(){
    let updateObj : Itodo = {
      todoItem : this.todoitem.nativeElement.value,
      todoId : this.editTodo.todoId
    }

    this.emitUpdateTodo.emit(updateObj)
     this.todoitem.nativeElement.value = ''
     this.isInEditMode = false
  }

}
