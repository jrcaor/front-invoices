import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { catchError, map, Observable, throwError } from 'rxjs';
import { Result } from '../../model/interface/result';
import { Iva } from '../../model/interface/iva';

function getErrorMessage(value: unknown): string | undefined {
    if (typeof value === 'string') {
        return value;
    }

    if (typeof value !== 'object' || value === null) {
        return undefined;
    }

    const body = value as Record<string, unknown>;
    if (typeof body['message'] === 'string') {
        return body['message'];
    }

    return getErrorMessage(body['error']) ?? getErrorMessage(body['object']);
}

@Service()
export class IvaService {
    private http=inject(HttpClient)
    url="http://localhost:3000"
    prefix="/api/invoices/v1"

    getIves():Observable<Iva[]>{
        var api=this.url+this.prefix+"/iva"
        return this.http.get<Result>(api).pipe(
            map(res=> res.object as Iva[]),
            catchError((err: unknown) => {
                let message: string;

                if (err instanceof HttpErrorResponse) {
                    console.log("HttpErrorResponse")
                    console.log(err)
                    message = getErrorMessage(err.error) ?? err.message;
                } else if (err instanceof Error) {
                    console.log("Error")
                    console.log(err)
                    message = err.message;
                } else {
                    message = 'Error inesperat en carregar els tipus d’IVA.';
                }
                console.log(message)
                return throwError(() => new Error(message));
            })
        )
    }
}
