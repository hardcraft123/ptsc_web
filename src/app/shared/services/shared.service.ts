import { Injectable } from '@angular/core';

@Injectable({
	providedIn: 'root'
})
export class SharedService {

	data = {};
	constructor() { }

	set(key, value) {
		this.data[key] = value;
	}

	get(key) {
		return this.data[key];
	}

	setCurrentUser(currentUser) {
		if (currentUser) {
			localStorage.setItem("__currentUser__", JSON.stringify(currentUser));
		} else {
			localStorage.removeItem("__currentUser__");
		}
	}

	getCurrentUser() {
		const val = localStorage.getItem("__currentUser__");
		try {
			if (val) {
				return JSON.parse(val);
			}
		} catch(e) {
			console.log('getCurrentUser error');
			console.error(e);
		}
		return false;
	}

	isLoggedIn() {
		return this.getCurrentUser();
	}

	convertArrayToKeyValueString(parentKey, array) {
		const objectArray = {};
		let str = '';

		array.forEach((arrayObj, index) => {
			Object.keys(arrayObj)
				.forEach(function eachKey(key) {
					str = parentKey;
					str += '[' + index + ']';
					str += '[' + key + ']'
					objectArray[str] = arrayObj[key];
				});

		});
		return objectArray;
	}

	removeKeyValue(object, key, value) {
		if (value === undefined) {
			return;
		}
		for (const i in object) {
			if (object[i][key] === value) {
				object.splice(i, 1);
			}
		}
	}

	findKeyValueIndex(object, key, value) {
		if (value === undefined) {
			return;
		}
		for (const i in object) {
			if (object[i][key] === value) {
				return i;
			}
		}
	}

	findKeyIndex(object, key) {
		if (key === undefined) {
			return;
		}
		for (const i in object) {
			if (object[i][key]) {
				return i;
			}
		}
	}

	convertNullToBlank(param) {
		Object.keys(param)
			.forEach(function eachKey(key) {
				param[key] = param[key] === undefined || param[key] === null || param[key] === 'null' ? '' : param[key];
			});
		return param;
	}

	fileToBase64(file) {
		return new Promise((resolve, reject) => {
			const reader = new FileReader();
			reader.readAsDataURL(file);
			reader.onload = () => resolve(reader.result);
			reader.onerror = error => reject(error);
		});
	}

	convertToDateObject(date: string) {
		let d: any = date.split('-');
		return {
			date: { year: parseInt(d[2]), month: parseInt(d[1]), day: parseInt(d[0]) },
			formatted: date
		}
	}
}
