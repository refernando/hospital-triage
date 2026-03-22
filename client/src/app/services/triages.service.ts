import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ApiDataResponse } from '../models/api-data-response';
import { RegisterTriageRequest, TriageResponse } from '../models/triage';
import { API_BASE_URL } from '../utils/http';

@Injectable({ providedIn: 'root' })
export class TriagesService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = `${API_BASE_URL}/Triages`;

  register(payload: RegisterTriageRequest): Observable<TriageResponse> {
    return this.http
      .post<ApiDataResponse<TriageResponse>>(this.endpoint, payload)
      .pipe(map((response) => response.data));
  }

  getLatest(): Observable<TriageResponse> {
    return this.http
      .get<ApiDataResponse<TriageResponse>>(`${this.endpoint}/latest`)
      .pipe(map((response) => response.data));
  }

  getByAttendanceId(attendanceId: number): Observable<TriageResponse | null> {
    return this.http
      .get<ApiDataResponse<TriageResponse | null>>(`${this.endpoint}/attendance/${attendanceId}`)
      .pipe(map((response) => response.data ?? null));
  }
}
