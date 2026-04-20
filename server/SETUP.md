# Admin Dashboard Setup

## Environment Variables

Create a `.env` file in the `server` directory with the following content:

```
ADMIN_PASS=your_admin_password_here
```

**Important:** Replace `your_admin_password_here` with your desired admin password. If the `.env` file is not found, the default password will be `admin123`.

The admin password is required to access the Dashboard API endpoints. The frontend will send this password in the `x-admin-pass` header with every request.

## Usage

1. Make sure your MySQL database is running
2. Start the server: `npm start`
3. Access the Dashboard from your portfolio site by clicking the "Dashboard" button in the navigation bar
4. Enter the admin password when prompted

