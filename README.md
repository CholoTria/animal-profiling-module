# Animal Profiling Module

An animal profiling module for pound management. It allows staff to record each captured animal with images and a description, and to check whether the animal is new or has been captured before.

## Overview

When an animal is brought into the pound, the user can:

- Add one or more images of the animal
- Enter a description (for example breed, color, size, markings, location captured)
- Review existing records to determine whether the animal has been captured previously

This helps the pound avoid duplicate records and keeps a history of repeat captures.

## Related Repository

This is the main project (the Ionic front end). It depends on a separate APIs repository that provides the PHP back end and the image uploads directory. Both must be set up for the application to work.

- APIs repository: https://github.com/CholoTria/animal-profiling-module-APIs

## Technology Stack

- Ionic Framework (front end)
- PHP (back end APIs, in the APIs repository)
- MySQL (database)
- Apache (web server)
- XAMPP (local server environment)

## Important: Place the Directories in htdocs

Both this project directory and the APIs directory must be placed inside the `htdocs` folder of your XAMPP installation.

Example of the expected layout after installation:

```
C:\xampp\htdocs\
    g6_finalRequirement_MC_SD4A\
    <apis-directory-name>\
```

On Linux or macOS, the path is typically `/opt/lampp/htdocs/` or `/Applications/XAMPP/htdocs/`.

The application will not work correctly if either directory is missing or placed outside `htdocs`.

## Prerequisites

Install the following before setting up the project:

- XAMPP (Apache and MySQL modules)
- Node.js and npm
- Ionic CLI

```bash
npm install -g @ionic/cli
```

## Installation

### 1. Clone both repositories into htdocs

```bash
cd C:\xampp\htdocs
git clone https://github.com/CholoTria/g6_finalRequirement_MC_SD4A.git
git clone https://github.com/CholoTria/animal-profiling-module-APIs.git
```

If the cloned APIs folder has a different name from the one expected by the app, rename it so it matches the URL configured in step 5.

### 2. Start XAMPP services

Open the XAMPP Control Panel and start:

- Apache
- MySQL

### 3. Set up the database

1. Open phpMyAdmin at `http://localhost/phpmyadmin`.
2. Create a new database (for example `animal_profiling`).
3. Import the provided SQL file into the new database.

### 4. Configure the APIs

Follow the setup instructions in the APIs repository README, including the database credentials in its PHP connection file and the write permissions on its `uploads` directory.

### 5. Set the APIs URL in the Ionic app

The Ionic app communicates with the APIs through a base URL. Update it to point to the APIs directory in `htdocs`:

```
http://localhost/<apis-directory-name>/
```

Look for the place where the API URL is defined in the project (commonly an environment file such as `src/environments/environment.ts`, or a service file) and set it to the URL above.

If you access the app from another device on the same network, replace `localhost` with the IP address of the computer running XAMPP.

### 6. Install and run the Ionic application

```bash
cd C:\xampp\htdocs\g6_finalRequirement_MC_SD4A
npm install
ionic serve
```

The app will open in your browser, usually at `http://localhost:8100`.

## Usage

1. Open the application.
2. Add a new animal record by uploading images and entering a description.
3. Before saving, search or browse existing records to check whether the animal has been captured before.
4. Save the record. If the animal is a repeat capture, link or note it against the existing profile.

## Troubleshooting

- **Blank page or 404 error:** Confirm that both directories are inside `htdocs` and that Apache is running.
- **App cannot reach the APIs:** Confirm the API base URL in the Ionic project matches the actual folder name of the APIs directory in `htdocs`.
- **Database connection error:** Check that MySQL is running and that the credentials in the APIs PHP connection file are correct.
- **Image upload fails:** Confirm the `uploads` directory in the APIs folder exists and is writable, and that the PHP `upload_max_filesize` and `post_max_size` values in `php.ini` are large enough.
- **CORS errors in the browser:** The Ionic app and the APIs run on different ports. Add the appropriate CORS headers to the PHP API responses.
