import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { GeoService } from '../../services/geo.service';

@Component({
  selector: 'app-formulaire',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './formulaire.component.html',
  styleUrls: ['./formulaire.component.scss']
})
export class FormulaireComponent implements OnInit {
  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private geoService: GeoService,
    private router: Router
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(2)]],
      prenom: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      telephone: ['', [Validators.pattern(/^[0-9]{10}$/)]],
      region: ['', Validators.required],
      departement: ['', Validators.required],
      commune: ['', Validators.required],
      sujet: ['', Validators.required]
    });

    this.loadRegions();
  }

  loadRegions() {
    this.geoService.getRegions().subscribe(regions => {
      this.regions.set(regions);
    });
  }

  onRegionChange(regionId: string) {
    if (regionId) {
      this.loading.set(true);
      this.geoService.getDepartements(regionId).subscribe(depts => {
        this.departements.set(depts);
        this.communes.set([]);
        this.form.patchValue({ departement: '', commune: '' });
        this.loading.set(false);
      });
    }
  }

  onDepartementChange(deptCode: string) {
    if (deptCode) {
      this.loading.set(true);
      this.geoService.getCommunes(deptCode).subscribe(communes => {
        this.communes.set(communes);
        this.form.patchValue({ commune: '' });
        this.loading.set(false);
      });
    }
  }

  get f() { 
    return this.form.controls; 
  }

  get nom() { 
    return this.f['nom']; 
  }
  get prenom() { 
    return this.f['prenom']; 
  }
  get email() { 
    return this.f['email']; 
  }
  get telephone() { 
    return this.f['telephone']; 
  }
  get region() { 
    return this.f['region']; 
  }
  get departement() { 
    return this.f['departement']; 
  }
  get commune() { 
    return this.f['commune']; 
  }
  get sujet() { 
    return this.f['sujet']; 
  }

  submit() {
    if (this.form.valid) {
      const ticket = {
        id: Date.now().toString(),
        ...this.form.value,
        date: new Date().toLocaleString('fr-FR'),
        statut: 'ouvert'
      };
      
      const tickets = JSON.parse(localStorage.getItem('tickets') || '[]');
      tickets.unshift(ticket);
      localStorage.setItem('tickets', JSON.stringify(tickets));
      
      alert('✅ Ticket créé avec succès ! Redirection...');
      this.router.navigate(['/liste']);
    } else {
      alert('❌ Formulaire invalide ! Vérifiez tous les champs obligatoires.');
      Object.keys(this.form.controls).forEach(key => {
        this.form.get(key)?.markAsTouched();
      });
    }
  }

  goToListe() {
    this.router.navigate(['/liste']);
  }
}
