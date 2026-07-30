import { TestBed } from '@angular/core/testing';

import { usuario } from '../Componentes/usuario/usuario';

describe('Usuario', () => {
  let service: usuario;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(usuario);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
