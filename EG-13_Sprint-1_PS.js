/**
 * @param {number} year
 * @return {boolean}
 */
function isLeapYear(year) {
	return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}

/**
 * @param {number} n
 * @return {number[]}
 */
function generateFibonacci(n) {
	const sequence = [];

	for (let index = 0; index < n; index += 1) {
		if (index === 0) {
			sequence.push(0);
		} else if (index === 1) {
			sequence.push(1);
		} else {
			sequence.push(sequence[index - 1] + sequence[index - 2]);
		}
	}

	return sequence;
}

/**
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
function findGCD(a, b) {
	a = Math.abs(a);
	b = Math.abs(b);

	while (b !== 0) {
		const remainder = a % b;
		a = b;
		b = remainder;
	}

	return a;
}

/**
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
function findLCM(a, b) {
	if (a === 0 || b === 0) {
		return 0;
	}

	return Math.abs((a / findGCD(a, b)) * b);
}

/**
 * @param {number} num
 * @return {boolean}
 */
function isPrime(num) {
	if (!Number.isInteger(num) || num < 2) {
		return false;
	}

	for (let divisor = 2; divisor <= Math.sqrt(num); divisor += 1) {
		if (num % divisor === 0) {
			return false;
		}
	}

	return true;
}

/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number[]}
 */
function mergeSortedArrays(arr1, arr2) {
	const merged = [];
	let firstIndex = 0;
	let secondIndex = 0;

	while (firstIndex < arr1.length && secondIndex < arr2.length) {
		if (arr1[firstIndex] <= arr2[secondIndex]) {
			merged.push(arr1[firstIndex]);
			firstIndex += 1;
		} else {
			merged.push(arr2[secondIndex]);
			secondIndex += 1;
		}
	}

	return merged.concat(arr1.slice(firstIndex), arr2.slice(secondIndex));
}

/**
 * @param {number[]} nums
 * @return {number}
 */
function findMedian(nums) {
	if (nums.length === 0) {
		return null;
	}

	const sortedNums = [...nums].sort((a, b) => a - b);
	const middleIndex = Math.floor(sortedNums.length / 2);

	if (sortedNums.length % 2 === 0) {
		return (sortedNums[middleIndex - 1] + sortedNums[middleIndex]) / 2;
	}

	return sortedNums[middleIndex];
}

/**
 * @param {number[]} nums
 * @return {number|null}
 */
function findSecondLargest(nums) {
	let largest = null;
	let secondLargest = null;

	for (const num of nums) {
		if (largest === null || num > largest) {
			secondLargest = largest;
			largest = num;
		} else if (num < largest && (secondLargest === null || num > secondLargest)) {
			secondLargest = num;
		}
	}

	return secondLargest;
}

/**
 * @param {Array} arr
 * @return {*}
 */
function findMode(arr) {
	if (arr.length === 0) {
		return null;
	}

	const frequencies = new Map();
	let mode = arr[0];
	let highestFrequency = 0;

	for (const value of arr) {
		const frequency = (frequencies.get(value) || 0) + 1;
		frequencies.set(value, frequency);

		if (frequency > highestFrequency) {
			highestFrequency = frequency;
			mode = value;
		}
	}

	return mode;
}

/**
 * @param {string[]} arr
 * @return {string[]}
 */
function naturalSort(arr) {
	return [...arr].sort((first, second) => {
		const firstParts = first.split(/(\d+)/);
		const secondParts = second.split(/(\d+)/);
		const partCount = Math.max(firstParts.length, secondParts.length);

		for (let index = 0; index < partCount; index += 1) {
			const firstPart = firstParts[index] || '';
			const secondPart = secondParts[index] || '';

			if (/^\d+$/.test(firstPart) && /^\d+$/.test(secondPart)) {
				const numericDifference = Number(firstPart) - Number(secondPart);
				if (numericDifference !== 0) {
					return numericDifference;
				}
			} else if (firstPart !== secondPart) {
				return firstPart.localeCompare(secondPart);
			}
		}

		return 0;
	});
}
