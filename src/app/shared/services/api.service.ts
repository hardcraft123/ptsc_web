import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Router, ActivatedRoute } from '@angular/router';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Subject, Observable, of } from 'rxjs';

import { SharedService } from './shared.service';

import { URLS } from '../constants/urls';

import 'rxjs/add/operator/catch';
import 'rxjs/add/operator/map';

@Injectable({
    providedIn: 'root'
})
export class ApiService {
    public jwtHelper: JwtHelperService = new JwtHelperService();
    constructor(
        private http: HttpClient,
        private router: Router,
        private route: ActivatedRoute,
        private sharedService: SharedService,
    ) { }

    get(url, outsideAPI = null) {
    return new Promise((resolve, reject) => {
        // ✅ Initialize HttpHeaders properly
        const headers = new HttpHeaders();
        
        this.setHeaders(headers, 'get')
            .then(data => {
                const l_data: any = data;

                const API = outsideAPI ? outsideAPI : URLS.API;
                return this.http.get(API + url, { headers: l_data.headers })
                    .subscribe((res: any) => {
                        console.log(res);
                        this.validateAPIResponse(res, resolve, reject);
                    }, error => {
                        if (error.status === 401 || error.status === 403 || error.status === 400) {
                            localStorage.removeItem('x-auth-token');
                            this.sharedService.setCurrentUser(false);
                            this.router.navigate(['un-auth/login']);
                        }
                        reject(error);
                    });
            });
    });
}
    delete(url) {
        // this.slimLoader.start();
        return new Promise((resolve, reject) => {

            // We're using Angular HTTP provider to request the data,
            // then on the response, it'll map the JSON data to a parsed JS object.
            // Next, we process the data and resolve the promise with the new data.
            const headers = new HttpHeaders();
            this.setHeaders(headers, 'get')
                .then(data => {
                    const l_data: any = data;

                    return this.http.delete(URLS.API + url, { headers: l_data.headers })
                        .subscribe(res => {
                            this.validateAPIResponse(res, resolve, reject);
                        }, error => {
                            // this.slimLoader.complete();
                            // Check for status code if it is 401 or 403, then redirect to login page.
                            if (error.status === 401 || error.status === 403 || error.status === 400) {
                                localStorage.removeItem('x-auth-token');
                                this.sharedService.setCurrentUser(false);
                                this.router.navigate(['un-auth/login']);
                            }
                            reject(error);
                        })
                });
        });
    }
    post(url, postdata) {
        // this.slimLoader.start();
        return new Promise((resolve, reject) => {
            // We're using Angular HTTP provider to request the data,
            // then on the response, it'll map the JSON data to a parsed JS object.
            // Next, we process the data and resolve the promise with the new data.
            const headers = new HttpHeaders();
            let doNotCheckForTokenExpiry = false;
            if (url === 'un-auth/login') {
                doNotCheckForTokenExpiry = true;
            }
            this.setHeaders(headers, 'post', doNotCheckForTokenExpiry)
                .then(data => {
                    const l_data: any = data;
                    const body = this.objectToParams(postdata);

                    this.http.post(URLS.API + url, body, { headers: l_data.headers })
                        .subscribe(res => {
                            this.validateAPIResponse(res, resolve, reject);
                        }, (error => {
                            // this.slimLoader.complete();
                            if (error.status === 401 || error.status === 403 || error.status === 400) {
                                localStorage.removeItem('x-auth-token');
                                this.sharedService.setCurrentUser(false);
                                this.router.navigate(['un-auth/login']);
                            }
                            reject(error);
                        }));

                });
        })
    }
    plainpost(url, postdata) {
        // this.slimLoader.start();
        return new Promise((resolve, reject) => {
            // We're using Angular HTTP provider to request the data,
            // then on the response, it'll map the JSON data to a parsed JS object.
            // Next, we process the data and resolve the promise with the new data.
            let headers = new HttpHeaders();
            headers = headers.set('Content-Type', 'application/x-www-form-urlencoded');
            const body = JSON.stringify(postdata);

            this.http.post(url, body, { headers: headers })
                .subscribe(res => {
                    this.validateAPIResponse(res, resolve, reject);
                }, (error => {
                    // this.slimLoader.complete();
                    // if (error.status === 401 || error.status === 403 || error.status === 400) {
                    //     localStorage.removeItem('x-auth-token');
                    //     this.sharedService.setCurrentUser(false);
                    //     this.router.navigate(['un-auth/login']);
                    // }
                    reject(error);
                }));
        })
    }
    put(url, postdata) {
        // this.slimLoader.start();
        return new Promise((resolve, reject) => {
            // We're using Angular HTTP provider to request the data,
            // then on the response, it'll map the JSON data to a parsed JS object.
            // Next, we process the data and resolve the promise with the new data.
            const headers = new HttpHeaders();
            let doNotCheckForTokenExpiry = false;
            if (url === 'un-auth/login') {
                doNotCheckForTokenExpiry = true;
            }
            this.setHeaders(headers, 'post', doNotCheckForTokenExpiry)
                .then(data => {
                    const l_data: any = data;
                    const body = this.objectToParams(postdata);

                    this.http.put(URLS.API + url, body, {
                        headers: l_data.headers
                    })
                        .subscribe(res => {
                            this.validateAPIResponse(res, resolve, reject);
                        }, (error => {
                            // this.slimLoader.complete();
                            if (error.status === 401 || error.status === 403 || error.status === 400) {
                                localStorage.removeItem('x-auth-token');
                                this.sharedService.setCurrentUser(false);
                                this.router.navigate(['un-auth/login']);
                            }
                            reject(error);
                        }));

                });
        })
    }


    postWithFile(url, postdata, files) {
        // this.slimLoader.start();
        return new Promise((resolve, reject) => {
            // We're using Angular HTTP provider to request the data,
            // then on the response, it'll map the JSON data to a parsed JS object.
            // Next, we process the data and resolve the promise with the new data.
            const headers = new HttpHeaders();
            const formData = new FormData();
            let doNotCheckForTokenExpiry = false;
            if (url === 'un-auth/login') {
                doNotCheckForTokenExpiry = true;
            }
            this.setHeaders(headers, 'file', doNotCheckForTokenExpiry)
                .then(data => {
                    const l_data: any = data;
                    if (files.file !== '' && files.file !== undefined && files.file !== null) {
                        formData.append(files.param, files.file, files.file.name);
                    }
                    if (postdata !== '' && postdata !== undefined && postdata !== null) {
                        for (const property in postdata) {
                            if (postdata.hasOwnProperty(property)) {
                                formData.append(property, postdata[property]);
                            }
                        }
                    }

                    this.http.post(URLS.API + url, formData, {
                        headers: l_data.headers
                    })
                        .subscribe(res => {
                            this.validateAPIResponse(res, resolve, reject);
                        }, (error => {
                            // this.slimLoader.complete();
                            if (error.status === 401 || error.status === 403 || error.status === 400) {
                                localStorage.removeItem('x-auth-token');
                                this.sharedService.setCurrentUser(false);
                                this.router.navigate(['un-auth/login']);
                            }
                            reject(error);
                        }));

                });
        });
    }


    postWithMultiFile(url, postdata, files) {
        // this.slimLoader.start();
        return new Promise((resolve, reject) => {
            // We're using Angular HTTP provider to request the data,
            // then on the response, it'll map the JSON data to a parsed JS object.
            // Next, we process the data and resolve the promise with the new data.
            const headers = new HttpHeaders();
            const formData: FormData = new FormData();
            let doNotCheckForTokenExpiry = false;
            if (url === 'un-auth/login') {
                doNotCheckForTokenExpiry = true;
            }
            this.setHeaders(headers, '', doNotCheckForTokenExpiry)
                .then(data => {
                    const l_data: any = data;

                    // For multiple files
                    for (let i = 0; i < files.length; i++) {
                        if (files[i].file !== '' && files[i].file !== undefined && files[i].file !== null) {
                            console.log(files[i].file + '*****' + files[i].file + '*******' + files[i].file);
                            formData.append(files[i].param, files[i].file, files[i].file.name);
                        }
                        // formData.append(`files[]`, files[i], files[i].name);
                    }

                    if (postdata !== '' && postdata !== undefined && postdata !== null) {
                        for (const property in postdata) {
                            if (postdata.hasOwnProperty(property)) {
                                formData.append(property, postdata[property]);
                            }
                        }
                    }

                    this.http.post(URLS.API + url, formData, {
                        headers: l_data.headers
                    })
                        .subscribe(res => {
                            this.validateAPIResponse(res, resolve, reject);
                        }, (error => {
                            // this.slimLoader.complete();
                            if (error.status === 401 || error.status === 403 || error.status === 400) {
                                localStorage.removeItem('x-auth-token');
                                this.sharedService.setCurrentUser(false);
                                this.router.navigate(['un-auth/login']);
                            }
                            reject(error);
                        }));

                });




        })
    }

    getTypeAheadValues(URL, paramList: string = ''): Observable<any> {

        return new Observable(obs => {
            const headers = new HttpHeaders();
            this.setHeaders(headers, 'get')
                .then(data => {
                    const l_data: any = data;

                    if (paramList !== '') {
                        paramList = '?' + paramList;
                    }
                    this.http.get(URLS.API + URL + paramList, { headers: l_data.headers })
                        .subscribe((res: any) => obs.next(res.data), err => {
                            obs.next([])
                        });

                });
        });


        /*let items = getMockPeople();
        if (term) {
            items = items.filter(x => x.name.toLocaleLowerCase().indexOf(term.toLocaleLowerCase()) > -1);
        }
        return of(items).pipe(delay(500));*/
    }

    getURLFromAPI(url) {
        return new Promise((resolve, reject) => {
            return this.http.get(url)
                .subscribe(data => {
                    this.validateAPIResponse(data, resolve, reject);
                }, error => {
                    if (error.status === 401 || error.status === 403 || error.status === 400) {
                        localStorage.removeItem('x-auth-token');
                        this.sharedService.setCurrentUser(false);
                        this.router.navigate(['un-auth/login']);
                    }
                    reject(error)
                })
        })
    }

    validateAPIResponse(res, resolve, reject) {
        resolve(res);
        // if (res && res.responseCode && res.responseCode.code === 'EC200') {
        //     resolve(res);
        // } else if (res && res.responseCode && res.responseCode.message) {
        //     reject(res.responseCode.message);
        // } else {
        //     reject('Something went wrong !!');
        // }
    }

    private isMobile() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    }

    private setHeaders(headers, type: string, doNotCheckForTokenExpiry: boolean = false) {
    return new Promise((resolve, reject) => {
        // ✅ Handle null headers
        if (!headers) {
            headers = new HttpHeaders();
        }

        if (type !== 'file') {
            headers = headers.set('Content-Type', 'application/x-www-form-urlencoded');
        } else {
            headers = headers.set('Accept', 'application/json');
        }

        const userToken: any = localStorage.getItem('x-auth-token');

        // Authorization: Bearer <token>
        if ((!doNotCheckForTokenExpiry) && userToken !== false && userToken !== null) {
            // Token expiry check code commented out in original
        }

        if (userToken !== false && userToken !== null) {
            headers = headers.set('Authorization', 'Bearer ' + userToken);
        }

        resolve({ headers: headers });
    });
}   

    /**
   * Converts an object to a parametrised string.
   * @param object
   * @returns {string}
   */
    public objectToParams(object) {
        return Object.keys(object).map((childKey) => {
            if (!Array.isArray(object[childKey])) {
                return `${childKey}=${encodeURIComponent(object[childKey])}`
            } else {
                return this.firstLevelArray(childKey, object[childKey]);
            }
        }).join('&');
    }
    /**
    * Converts a sub-object to a parametrised string.
    * @param object
    * @returns {string}
    */
    private firstLevelArray(key, array): string {
        let arrayString = '';
        if (array.length > 0) {
            array.forEach((res, index) => {
                if (typeof res === 'object') {
                    arrayString += Object.keys(res).map((childKey) => {
                        if (!Array.isArray(res[childKey])) {
                            return `${key}[${index}][${childKey}]=${encodeURIComponent(res[childKey])}`
                        } else {
                            return this.secondLevelArray(key, childKey, index, childKey, res[childKey]);
                        }
                    }).join('&');
                } else {
                    arrayString += `${key}[${index}]=${encodeURIComponent(res)}`;
                }
                if (array.length - 1 !== index) {
                    arrayString += '&';
                }
            })
        } else {
            arrayString += `${key}[]=`;
        }
        return arrayString;
    }

    private secondLevelArray(superParentKey, parentKey, parentIndex, key, array): string {
        let arrayString = '';
        array.forEach((res, index) => {
            arrayString += Object.keys(res).map((childKey) => {
                if (!Array.isArray(res[childKey])) {
                    return `${superParentKey}[${parentIndex}][${parentKey}][${index}][${childKey}]=${encodeURIComponent(res[childKey])}`
                } else {
                    return '';
                }
            }).join('&');
            if (array.length - 1 !== index) {
                arrayString += '&';
            }
        })
        return arrayString;
    }

    private isJsObject(obj) {
        return /^\[object (?:object|global|window)\]$/i
            .test(Object.prototype.toString.call(obj));
    }

    private refreshToken(userToken) {
        return new Promise((resolve, reject) => {
            const headers = new HttpHeaders();
            this.setHeaders(headers, 'get')
                .then((header: any) => {
                    return this.http.get(URLS.API + 'auth/refresh_token', { headers: header.headers })
                        .subscribe((data: any) => {
                            const token = data.token;
                            const decode_user = this.jwtHelper.decodeToken(token);
                            this.sharedService.setCurrentUser(decode_user);
                            localStorage.setItem('x-auth-token', token);
                            resolve(data);
                        }, error => {
                            localStorage.removeItem('x-auth-token');
                            this.sharedService.setCurrentUser(false);
                            reject(error)
                        });
                });
        })
    }

    downloadFile(fileURL, postdata) {
        const headers = new HttpHeaders();
        return new Promise((resolve, reject) => {
            this.setHeaders(headers, "post")
                .then(data => {
                    let l_data: any = data;
                    const body = this.objectToParams(postdata);
                    return this.http.post(URLS.API + fileURL, body, { headers: l_data.headers, responseType: 'blob' })
                        .subscribe(data => {
                            resolve(data)
                        }, error => {
                            if (error.status == 401 || error.status == 403 || error.status == 400) {
                                localStorage.removeItem('x-auth-token');
                                localStorage.removeItem('X-TENANT-SLUG');
                                this.router.navigateByUrl('/login');
                            }
                            reject(error)
                        })

                });
        });
    }

    externalGet(url) {
        return new Promise((resolve, reject) => {
            return this.http.get(url)
                .subscribe((res: any) => {
                    resolve(res)
                }, error => {
                    reject(error);
                })
        });
    }
}
