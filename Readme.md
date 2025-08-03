## Core Concept

Intersection Observer API provides a way to observe changes in intersection of target element with parent
element or browser viewport.

In simpler words, Intersection Observer API allows us to observe when an element enters or exits the viewport or specified parent (root) element and how much of it is visible (Intersection Ratio)

## Usage

Allows us to Implement

- Lazy Loading Images
- Infinite Scrolling
- Reporting Visibility of Element For Analytics
- Playing/Pausing Animation on basis of visibility to user
- Table of Content for any document

## Terminology Regarding Intersection Observer API

### Intersection Observer

This is the API itself represented by Intersection Observer Constructor.It allows us to configure and create an observer instance that watches for changes in Intersection of target element with its root element which could be parent element or browser viewport.

### Target Element

Specific DOM Element that we want to observe for Intersection Changes. We pass element to `observe` method of `IntersectionObserver` Instance.

### Root Element

This is where we specify the parent element if parent element is not specified default is browser's viewport. The Target Element must be child of root element.

### Intersection Ratio

varies b/w 0.0 and 1.0. It indicates percentage of target element that is currently visible within root element.

### Intersection Entry

When an intersection change occurs, callback function receives an array of Intersection Entry Objects.
Each Intersection Entry Object provides information about one target element and it has two key properties :

1. isIntersecting
2. intersectionRatio

### Callback Function

This is function that we provide while creating an `IntersectionObserver` Instance. It gets executed whenever the intersection status of any observed element changes.

The Callback Function receives two arguments :

1. An array of `IntersectionEntry` Objects, one for each target element whose Intersection Status Changed.
2. Reference to `IntersectionObserver` Instance.

### Options

Optional Object that we can pass to `IntersectionObserver` to configure its behavior.

1. root : to specify root element
2. threshold : specify at what value of `IntersectionRatio` should the callback function be fired.
