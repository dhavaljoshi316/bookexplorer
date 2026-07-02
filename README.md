# Book Explorer - Description

This is a React web application that lets users search for books using the Google Books API, read profiles in details and manage a list of favorite entries with custom notes and tags.

## Tech Stack Explanation:
RTK: React Context is easy to setup but it causes child components to render whenever the data updates, but using Redux Toolkit we can made sure that components only re-renders when needed - so its better for Performance optimization.

Tailwind: I have chose Tailwind for styling because it is simpler to load yet Powerful enough to create smooth UI rather than choosing MUI we can say a little bit more bulky UI Kit for this Project.

Central APIs and Store Files: 
Here I have made sure that readability can be more, and also made folders and files for more utilisation and centralisation, Logic and APIs utilities are also separate to prevent messiness in Project and also we can make it dynamic as well.
It also makes any other code and components more clear, dynamic, readable and easy to maintain as we just have to change in one file for global Impact.
---

## Technical Stack I've used in it:
* **Main Stack:** Vite + ReactJS
* **State Management:** Redux Toolkit
* **Routing:** React Router DOM
* **Styling:** Tailwind CSS v4
---

## Project setup and Installation steps to run it:

Follow these steps to run and test this project:

### 1. Generate and Set the API Key
you must generate your own free API key.
1. Create or open an existing project in the [Google Cloud Console](https://console.cloud.google.com/).
2. Go to the **API Library**, search for **Books API**, and click **Enable**.
3. Go to **APIs & Services > Credentials**, click **Create Credentials**, and choose **API Key**.
4. In the root of this project, create a file named `.env` and add your key:
   VITE_BOOKS_API_KEY=your_actual_api_key_here

### 2. Install and Run Project
run below commands one by one.
1. **npm install**
2. **npm run dev** 
and it will launch project in localhost

Thank You.
Dhaval Joshi