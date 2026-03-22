import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ApiDataResponse } from '../models/api-data-response';
import { AttendanceResponse, GenerateAttendanceRequest } from '../models/attendance';
import { API_BASE_URL } from '../utils/http';

@Injectable({ providedIn: 'root' })
export class AttendancesService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = `${API_BASE_URL}/Attendances`;

  generate(payload: GenerateAttendanceRequest): Observable<AttendanceResponse> {
    return this.http
      .post<ApiDataResponse<AttendanceResponse>>(this.endpoint, payload)
      .pipe(map((response) => response.data));
  }

  listAll(): Observable<AttendanceResponse[]> {
    return this.http
      .get<ApiDataResponse<AttendanceResponse[]>>(this.endpoint)
      .pipe(map((response) => response.data));
  }

  listWaitingQueue(): Observable<AttendanceResponse[]> {
    return this.http
      .get<ApiDataResponse<AttendanceResponse[]>>(`${this.endpoint}/queue`)
      .pipe(map((response) => response.data));
  }

  listWaitingForTriage(): Observable<AttendanceResponse[]> {
    return this.http
      .get<ApiDataResponse<AttendanceResponse[]>>(`${this.endpoint}/waiting-triage`)
      .pipe(map((response) => response.data));
  }

  callNextFromQueue(): Observable<AttendanceResponse> {
    return this.http
      .post<ApiDataResponse<AttendanceResponse>>(`${this.endpoint}/next`, {})
      .pipe(map((response) => response.data));
  }

  getCurrent(): Observable<AttendanceResponse> {
    return this.http
      .get<ApiDataResponse<AttendanceResponse>>(`${this.endpoint}/current`)
      .pipe(map((response) => response.data));
  }

  complete(attendanceId: number): Observable<AttendanceResponse> {
    return this.http
      .patch<ApiDataResponse<AttendanceResponse>>(`${this.endpoint}/${attendanceId}/complete`, {})
      .pipe(map((response) => response.data));
  }

  cancel(attendanceId: number): Observable<AttendanceResponse> {
    return this.http
      .patch<ApiDataResponse<AttendanceResponse>>(`${this.endpoint}/${attendanceId}/cancel`, {})
      .pipe(map((response) => response.data));
  }

  getLatest(): Observable<AttendanceResponse> {
    return this.http
      .get<ApiDataResponse<AttendanceResponse>>(`${this.endpoint}/latest`)
      .pipe(map((response) => response.data));
  }
}
