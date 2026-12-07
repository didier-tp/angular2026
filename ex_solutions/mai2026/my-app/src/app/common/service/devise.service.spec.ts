import { TestBed } from '@angular/core/testing';

import { DeviseService } from './devise.service';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Devise } from '../data/devise';

describe('DeviseService', () => {
  let service: DeviseService;
  let httpMock: HttpTestingController;
  const EXCEPTED_RELATIVE_API_URL = 'tp/devise-api/v1/public/devises';
  const mockAllDevisesData = [
    new Devise('EUR','euro',1.0),
    new Devise('USD','dollar',1.1),
    new Devise('GBP','livre',0.9)
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()]
    });
    service = TestBed.inject(DeviseService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();  // Verify no outstanding requests
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('.getAllDevises$', () => {
    it('should make GET request and return data', () => {
      service.getAllDevises$().subscribe(data => {
        expect(data).toEqual(mockAllDevisesData);
      });

      const req = httpMock.expectOne(EXCEPTED_RELATIVE_API_URL);
      expect(req.request.method).toEqual('GET');
      req.flush(mockAllDevisesData);
    });

  });
});

//ng test --include=**/devise.service.spec.ts
