import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { AiFormFillResponse } from "../../models/types/assistant.types";

@Injectable({ providedIn: 'root' })
export class AssistantService {
   private readonly baseUrl = 'http://localhost:4000/api/assistant';
  constructor(private http: HttpClient) {}

  sendMessage(message: string, context: any) {
    return this.http.post<AiFormFillResponse>(`${this.baseUrl}`, {
      message,
      context,
    });
  }
}
