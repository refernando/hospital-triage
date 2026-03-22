import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ApiDataResponse } from '../models/api-data-response';
import { CreatePatientRequest, PatientResponse, UpdatePatientRequest } from '../models/patient';
import { API_BASE_URL } from '../utils/http';

@Injectable({ providedIn: 'root' })
export class PatientsService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = `${API_BASE_URL}/Patients`;

  create(payload: CreatePatientRequest): Observable<PatientResponse> {
    return this.http
      .post<ApiDataResponse<PatientResponse>>(this.endpoint, payload)
      .pipe(map((response) => response.data));
  }

  getById(id: number): Observable<PatientResponse> {
    return this.http
      .get<ApiDataResponse<PatientResponse>>(`${this.endpoint}/${id}`)
      .pipe(map((response) => response.data));
  }

  list(): Observable<PatientResponse[]> {
    return this.http
      .get<ApiDataResponse<PatientResponse[]>>(this.endpoint)
      .pipe(map((response) => response.data));
  }

  getLatest(): Observable<PatientResponse> {
    return this.http
      .get<ApiDataResponse<PatientResponse>>(`${this.endpoint}/latest`)
      .pipe(map((response) => response.data));
  }

  update(id: number, payload: UpdatePatientRequest): Observable<PatientResponse> {
    return this.http
      .put<ApiDataResponse<PatientResponse>>(`${this.endpoint}/${id}`, payload)
      .pipe(map((response) => response.data));
  }
}
