import { TestBed } from '@angular/core/testing';

import { SpinnerauthService } from './spinnerauth.service';

describe('SpinnerauthService', () => {
  let service: SpinnerauthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SpinnerauthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
