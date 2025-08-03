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

### Intersection Observer Constructor

This is used to create new observer instance.It allows us to configure and create an observer instance that watches for changes in Intersection of target element with its root element which could be parent element or browser viewport.
It takes two arguments:

- `callback`: A function that will be executed whenever the observed element's intersection status changes.
- `options` (optional): An object that allows you to configure how the observer detects intersection.

```javascript
const observer = new IntersectionObserver(callback, options);
```

### Target Element

Specific DOM Element that we want to observe for Intersection Changes.

**`observer(targetElement)`:**
Once we have an `IntersectionObserver` instance, we use `observe` method to tell `IntersectionObserver API` which DOM element we want to observe. You can observe multiple elements with a single observer instance.

```javascript
observer.observe(document.querySelector("#myElement"));
```

**`unobserve(targetElement)`:**
This method tells the observer to stop watching a specific target element. This is crucial for performance, especially in scenarios like lazy loading, where we only need to load an image once it's visible and then we can stop observing it.

```javascript
observer.unobserve(document.querySelector("#myElement"));
```

**`disconnect()`:**
This method tells the observer to stop watching _all_ of its target elements. It's useful for cleanup, for example, when the component that created the observer is unmounted.

```javascript
observer.disconnect();
```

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

```javascript
const callback = (entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      // The target element is now visible (or intersecting)
      // Perform your action, e.g., load the image
      console.log("Element is visible:", entry.target);
      observer.unobserve(entry.target); // Stop observing once it's visible
    } else {
      // The target element is no longer visible
      console.log("Element is not visible:", entry.target);
    }
  });
};
```

### Options

Optional Object that we can pass to `IntersectionObserver` to configure its behavior.

1. root : to specify root element
2. threshold : specify at what value of `IntersectionRatio` should the callback function be fired.
