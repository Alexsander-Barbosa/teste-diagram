import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule, Validators } from "@angular/forms";

@Component({
    selector: "app-building-submission",
    templateUrl: "./buildingSub.html",
    styleUrl: "./buildingSub.scss",
    standalone: true,
    imports: [
        ReactiveFormsModule
    ]
})

export class BuildingSubmissionComponent {
    protected buildingName = new FormControl<string>("", Validators.required);
    protected buildingLevels = new FormControl<number>(0, [Validators.required, Validators.min(1)]);

    
    protected submitted = false;
}