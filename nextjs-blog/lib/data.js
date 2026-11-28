import got from 'got'; // Import the HTTP client used to request the WordPress API.

// Retrieve all posts, sort them alphabetically by title, and return metadata as string
export async function getSortedPostsData(dataURL) {
    // Hold the HTTP response so its body can be parsed below.
    let jsonString;
    try {
        // Request the posts from the configured WordPress endpoint.
        jsonString = await got(dataURL);
        // Log the response body for debugging.
        console.log(jsonString.body);
    } catch (error) {
        // Attempt to provide an empty response body if the request fails.
        jsonString.body = [];
        // Log the request error for debugging.
        console.log(error);
    }

    // parse the wp JSON file
    // Convert the response body from JSON text into post objects.
    const jsonObj = JSON.parse(jsonString.body);
    
    // Sort posts alphabetically by their title
    // Order the post objects by title, comparing titles as strings.
    jsonObj.sort((a, b) => a.title.rendered.localeCompare(b.title.rendered));
    
    // Map through the items to format and return an array of post metadata
    return jsonObj.map(item => ({
        slug: item.slug, // Use the WordPress slug in the review URL.
        title: item.title.rendered, // Include the post title in the page metadata.
        date: item.date // Include the post publication date in the page metadata.
    })); // Return the formatted metadata for every post.
}

// Retrieve all post slugs formatted as route parameters for Next.js dynamic routing (getStaticPaths)
export async function getAllPostIds(dataURL) {
    // Hold the HTTP response so its body can be parsed below.
    let jsonString;
    try {
        // Request the posts from the configured WordPress endpoint.
        jsonString = await got(dataURL);
        // Log the response body for debugging.
        console.log(jsonString.body);
    } catch (error) {
        // Attempt to provide an empty response body if the request fails.
        jsonString.body = [];
        // Log the request error for debugging.
        console.log(error);
    }

    // parse the wp JSON file
    // Convert the response body from JSON text into post objects.
    const jsonObj = JSON.parse(jsonString.body);
    
    // Return an array of objects matching the required format { params: { id: ... } }
    return jsonObj.map(item => ({
            params: {
                id: item.slug // Use the slug as the dynamic route parameter.
            }
    })); // Return the route parameters for all posts.
}

// Retrieve post data by matching the provided slug
export async function getPostData(slug, dataURL) {
    // Hold the HTTP response so its body can be parsed below.
    let jsonString;
    try {
        // Request the posts from the configured WordPress endpoint.
        jsonString = await got(dataURL);
        // Log the response body for debugging.
        console.log(jsonString.body);
    } catch (error) {
        // Attempt to provide an empty response body if the request fails.
        jsonString.body = [];
        // Log the request error for debugging.
        console.log(error);
    }

    // parse the wp JSON file
    // Convert the response body from JSON text into post objects.
    const jsonObj = JSON.parse(jsonString.body);
    
    // Keep only the post whose WordPress slug matches the requested route.
    const objReturned = jsonObj.filter(obj => obj.slug === slug);
    
    // If no post is found, return fallback/default values
    if (objReturned.length === 0) {
        return {
            slug: slug, // Preserve the requested slug in the fallback data.
            title: '--Blank--', // Supply a placeholder title when no post matches.
            date: '1970-01-01', // Supply a valid default date when no post matches.
            //author: 'None', // Indicate that no author data is available.
            contentHtml: '<p>No Content</p>' // Supply placeholder markup when no post matches.
        }; // Return the fallback post data.
    } else {
        // Otherwise return the matched post object
        return {
            ...objReturned[0],
            date: objReturned[0].date // Expose the WordPress publication date as the page's date field.
        }; // Return the matched post with the expected date property.
    }
}