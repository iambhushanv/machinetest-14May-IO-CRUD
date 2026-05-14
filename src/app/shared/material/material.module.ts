import { NgModule } from "@angular/core";
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {MatIconModule} from '@angular/material/icon';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatDialogModule} from '@angular/material/dialog';






let arr = [MatButtonModule, MatCardModule, MatIconModule, MatSnackBarModule, MatDialogModule]

@NgModule({
    imports: [...arr],
    exports: [...arr]
})
export class materialModule {

}
