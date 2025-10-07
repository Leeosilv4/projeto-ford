import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarrinhoIconeComponent } from './carrinho-icone.component';

describe('CarrinhoIconeComponent', () => {
  let component: CarrinhoIconeComponent;
  let fixture: ComponentFixture<CarrinhoIconeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarrinhoIconeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarrinhoIconeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
