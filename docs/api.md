# StudentBoard API Documentation

## API Overview

StudentBoard API is a RESTful API that powers the web and mobile applications. It follows REST principles, uses JSON for request/response bodies, and implements JWT-based authentication.

**Base URL (Production):** `https://api.studentboard.me/v1`
**Base URL (Staging):** `https://api-staging.studentboard.me/v1`
**Base URL (Local):** `http://localhost:3000/api/v1`

---

## Authentication

### Overview

StudentBoard uses JWT (JSON Web Tokens) for authentication. Tokens are returned upon successful login and must be included in subsequent requests.

**Token Storage:**
- Web: httpOnly cookies (automatic)
- Mobile: Secure storage

**Token Types:**
- **Access Token:** Short-lived (15 minutes), used for API requests
- **Refresh Token:** Long-lived (7 days), used to obtain new access tokens

### Authentication Headers

```http
Authorization: Bearer {access_token}
```

For cookie-based auth (web), tokens are automatically included.

---

## Authentication Endpoints

### Register User

Create a new user account.

**Endpoint:** `POST /auth/register`

**Request Body:**
```json
{
  "email": "student@university.edu",
  "password": "securePassword123",
  "role": "student",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Validation:**
- `email`: Valid email format, unique
- `password`: Minimum 8 characters
- `role`: Either "student" or "company"
- `firstName`: Required, 2-50 characters
- `lastName`: Required, 2-50 characters

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_abc123",
      "email": "student@university.edu",
      "role": "student",
      "firstName": "John",
      "lastName": "Doe",
      "emailVerified": false,
      "createdAt": "2025-10-17T10:30:00Z"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "Account created successfully. Please verify your email."
}
```

**Error Responses:**
- `400 Bad Request`: Validation failed
- `409 Conflict`: Email already exists

---

### Login

Authenticate and receive access tokens.

**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "student@university.edu",
  "password": "securePassword123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_abc123",
      "email": "student@university.edu",
      "role": "student",
      "firstName": "John",
      "lastName": "Doe",
      "profileComplete": true
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Responses:**
- `401 Unauthorized`: Invalid credentials
- `429 Too Many Requests`: Rate limit exceeded (5 attempts per minute)

---

### Logout

Invalidate current session tokens.

**Endpoint:** `POST /auth/logout`

**Headers:** Requires authentication

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

### Refresh Token

Obtain a new access token using refresh token.

**Endpoint:** `POST /auth/refresh`

**Request Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### Verify Email

Verify user email address.

**Endpoint:** `POST /auth/verify-email`

**Request Body:**
```json
{
  "token": "verification_token_from_email"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Email verified successfully"
}
```

---

### Request Password Reset

Send password reset email.

**Endpoint:** `POST /auth/forgot-password`

**Request Body:**
```json
{
  "email": "student@university.edu"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Password reset email sent"
}
```

---

### Reset Password

Reset password using token from email.

**Endpoint:** `POST /auth/reset-password`

**Request Body:**
```json
{
  "token": "reset_token_from_email",
  "newPassword": "newSecurePassword123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Password reset successfully"
}
```

---

## User Endpoints

### Get Current User

Get authenticated user's profile.

**Endpoint:** `GET /users/me`

**Headers:** Requires authentication

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "user_abc123",
    "email": "student@university.edu",
    "role": "student",
    "firstName": "John",
    "lastName": "Doe",
    "emailVerified": true,
    "profileComplete": true,
    "createdAt": "2025-10-17T10:30:00Z",
    "profile": {
      "id": "profile_xyz789",
      "bio": "Computer Science student passionate about AI",
      "university": "Universidad Complutense de Madrid",
      "degree": "Computer Science",
      "graduationYear": 2026,
      "skills": ["JavaScript", "Python", "React"],
      "profilePhotoUrl": "https://cdn.studentboard.me/photos/user_abc123.jpg",
      "cvUrl": "https://cdn.studentboard.me/cvs/user_abc123.pdf",
      "location": "Madrid, Spain"
    }
  }
}
```

---

### Update Current User

Update authenticated user's basic information.

**Endpoint:** `PUT /users/me`

**Headers:** Requires authentication

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "newemail@university.edu"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "user_abc123",
    "email": "newemail@university.edu",
    "firstName": "John",
    "lastName": "Doe"
  },
  "message": "Profile updated successfully"
}
```

---

### Delete Account

Delete user account and all associated data.

**Endpoint:** `DELETE /users/me`

**Headers:** Requires authentication

**Request Body:**
```json
{
  "password": "userPassword123",
  "confirmation": "DELETE"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Account deleted successfully"
}
```

---

## Student Profile Endpoints

### Get Student Profile

Get student profile by ID (public).

**Endpoint:** `GET /profiles/students/{studentId}`

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "profile_xyz789",
    "userId": "user_abc123",
    "firstName": "John",
    "lastName": "Doe",
    "bio": "Computer Science student passionate about AI",
    "university": "Universidad Complutense de Madrid",
    "degree": "Computer Science",
    "graduationYear": 2026,
    "skills": ["JavaScript", "Python", "React"],
    "profilePhotoUrl": "https://cdn.studentboard.me/photos/user_abc123.jpg",
    "location": "Madrid, Spain",
    "cvUrl": "https://cdn.studentboard.me/cvs/user_abc123.pdf"
  }
}
```

---

### Update Student Profile

Update authenticated student's profile.

**Endpoint:** `PUT /profiles/students/me`

**Headers:** Requires authentication (student role)

**Request Body:**
```json
{
  "bio": "Updated bio",
  "university": "Universidad Complutense de Madrid",
  "degree": "Computer Science",
  "graduationYear": 2026,
  "skills": ["JavaScript", "Python", "React", "Node.js"],
  "location": "Madrid, Spain"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "profile_xyz789",
    "bio": "Updated bio",
    "university": "Universidad Complutense de Madrid",
    "degree": "Computer Science",
    "graduationYear": 2026,
    "skills": ["JavaScript", "Python", "React", "Node.js"],
    "location": "Madrid, Spain",
    "updatedAt": "2025-10-17T11:00:00Z"
  }
}
```

---

## Company Profile Endpoints

### Get Company Profile

Get company profile by ID (public).

**Endpoint:** `GET /profiles/companies/{companyId}`

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "company_def456",
    "userId": "user_company123",
    "companyName": "TechCorp Spain",
    "industry": "Technology",
    "companySize": "50-100",
    "description": "Leading tech company in Madrid",
    "website": "https://techcorp.es",
    "logoUrl": "https://cdn.studentboard.me/logos/company_def456.png",
    "location": "Madrid, Spain",
    "foundedYear": 2015
  }
}
```

---

### Update Company Profile

Update authenticated company's profile.

**Endpoint:** `PUT /profiles/companies/me`

**Headers:** Requires authentication (company role)

**Request Body:**
```json
{
  "companyName": "TechCorp Spain",
  "industry": "Technology",
  "companySize": "50-100",
  "description": "Updated description",
  "website": "https://techcorp.es",
  "location": "Madrid, Spain"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "company_def456",
    "companyName": "TechCorp Spain",
    "industry": "Technology",
    "companySize": "50-100",
    "description": "Updated description",
    "website": "https://techcorp.es",
    "location": "Madrid, Spain",
    "updatedAt": "2025-10-17T11:00:00Z"
  }
}
```

---

## Opportunity Endpoints

### List Opportunities

Get paginated list of opportunities with filters.

**Endpoint:** `GET /opportunities`

**Query Parameters:**
- `page` (integer, default: 1): Page number
- `limit` (integer, default: 20, max: 100): Items per page
- `type` (string): Filter by type (internship, part-time, entry-level)
- `location` (string): Filter by location
- `search` (string): Search in title and description
- `sort` (string, default: "newest"): Sort order (newest, oldest, deadline)

**Example:** `GET /opportunities?type=internship&location=Madrid&page=1&limit=20`

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "opp_123abc",
      "companyId": "company_def456",
      "company": {
        "companyName": "TechCorp Spain",
        "logoUrl": "https://cdn.studentboard.me/logos/company_def456.png"
      },
      "title": "Software Engineering Intern",
      "type": "internship",
      "location": "Madrid, Spain",
      "locationType": "hybrid",
      "description": "Join our team as a software engineering intern...",
      "requirements": ["JavaScript", "React", "Node.js"],
      "salaryRange": "€800-1200/month",
      "deadline": "2025-12-31T23:59:59Z",
      "status": "active",
      "viewCount": 150,
      "applicationCount": 25,
      "createdAt": "2025-10-15T10:00:00Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "totalPages": 8
  }
}
```

---

### Get Opportunity

Get single opportunity by ID.

**Endpoint:** `GET /opportunities/{opportunityId}`

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "opp_123abc",
    "companyId": "company_def456",
    "company": {
      "companyName": "TechCorp Spain",
      "logoUrl": "https://cdn.studentboard.me/logos/company_def456.png",
      "location": "Madrid, Spain",
      "industry": "Technology"
    },
    "title": "Software Engineering Intern",
    "type": "internship",
    "location": "Madrid, Spain",
    "locationType": "hybrid",
    "description": "Full description...",
    "requirements": ["JavaScript", "React", "Node.js"],
    "responsibilities": ["Develop features", "Write tests", "Code reviews"],
    "benefits": ["Flexible hours", "Learning budget", "Modern tech stack"],
    "salaryRange": "€800-1200/month",
    "duration": "6 months",
    "startDate": "2026-01-15",
    "deadline": "2025-12-31T23:59:59Z",
    "status": "active",
    "viewCount": 150,
    "applicationCount": 25,
    "createdAt": "2025-10-15T10:00:00Z",
    "updatedAt": "2025-10-16T14:00:00Z"
  }
}
```

---

### Create Opportunity

Create a new opportunity (companies only).

**Endpoint:** `POST /opportunities`

**Headers:** Requires authentication (company role)

**Request Body:**
```json
{
  "title": "Software Engineering Intern",
  "type": "internship",
  "location": "Madrid, Spain",
  "locationType": "hybrid",
  "description": "Join our team as a software engineering intern...",
  "requirements": ["JavaScript", "React", "Node.js"],
  "responsibilities": ["Develop features", "Write tests"],
  "benefits": ["Flexible hours", "Learning budget"],
  "salaryRange": "€800-1200/month",
  "duration": "6 months",
  "startDate": "2026-01-15",
  "deadline": "2025-12-31T23:59:59Z"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "opp_123abc",
    "title": "Software Engineering Intern",
    "status": "active",
    "createdAt": "2025-10-17T11:00:00Z"
  },
  "message": "Opportunity created successfully"
}
```

---

### Update Opportunity

Update an existing opportunity (company owner only).

**Endpoint:** `PUT /opportunities/{opportunityId}`

**Headers:** Requires authentication (company role, owner only)

**Request Body:** Same as Create Opportunity

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "opp_123abc",
    "title": "Software Engineering Intern",
    "updatedAt": "2025-10-17T11:30:00Z"
  },
  "message": "Opportunity updated successfully"
}
```

---

### Delete Opportunity

Delete an opportunity (company owner only).

**Endpoint:** `DELETE /opportunities/{opportunityId}`

**Headers:** Requires authentication (company role, owner only)

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Opportunity deleted successfully"
}
```

---

### Get Company's Opportunities

Get all opportunities for authenticated company.

**Endpoint:** `GET /opportunities/me`

**Headers:** Requires authentication (company role)

**Query Parameters:** Same as List Opportunities

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "opp_123abc",
      "title": "Software Engineering Intern",
      "status": "active",
      "applicationCount": 25,
      "viewCount": 150,
      "createdAt": "2025-10-15T10:00:00Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 5,
    "totalPages": 1
  }
}
```

---

## Application Endpoints

### Apply to Opportunity

Submit application to an opportunity (students only).

**Endpoint:** `POST /opportunities/{opportunityId}/apply`

**Headers:** Requires authentication (student role)

**Request Body:**
```json
{
  "coverLetter": "I am very interested in this position because..."
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "app_789xyz",
    "opportunityId": "opp_123abc",
    "studentId": "user_abc123",
    "status": "submitted",
    "appliedAt": "2025-10-17T11:00:00Z"
  },
  "message": "Application submitted successfully"
}
```

**Error Responses:**
- `400 Bad Request`: Already applied
- `404 Not Found`: Opportunity not found or expired

---

### Get Student's Applications

Get all applications for authenticated student.

**Endpoint:** `GET /applications/me`

**Headers:** Requires authentication (student role)

**Query Parameters:**
- `status` (string): Filter by status (submitted, reviewing, rejected, accepted)
- `page`, `limit`: Pagination

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "app_789xyz",
      "opportunity": {
        "id": "opp_123abc",
        "title": "Software Engineering Intern",
        "company": {
          "companyName": "TechCorp Spain",
          "logoUrl": "https://cdn.studentboard.me/logos/company_def456.png"
        }
      },
      "status": "reviewing",
      "appliedAt": "2025-10-17T11:00:00Z",
      "updatedAt": "2025-10-17T15:00:00Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 10
  }
}
```

---

### Get Applications for Opportunity

Get all applications for a specific opportunity (company owner only).

**Endpoint:** `GET /opportunities/{opportunityId}/applications`

**Headers:** Requires authentication (company role, owner only)

**Query Parameters:**
- `status` (string): Filter by status
- `page`, `limit`: Pagination

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "app_789xyz",
      "student": {
        "id": "user_abc123",
        "firstName": "John",
        "lastName": "Doe",
        "university": "Universidad Complutense de Madrid",
        "degree": "Computer Science",
        "skills": ["JavaScript", "React"],
        "profilePhotoUrl": "https://cdn.studentboard.me/photos/user_abc123.jpg"
      },
      "coverLetter": "I am very interested...",
      "status": "submitted",
      "appliedAt": "2025-10-17T11:00:00Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 25
  }
}
```

---

### Update Application Status

Update application status (company owner only).

**Endpoint:** `PUT /applications/{applicationId}/status`

**Headers:** Requires authentication (company role, owner only)

**Request Body:**
```json
{
  "status": "accepted",
  "note": "We'd love to have you join our team!"
}
```

**Valid Statuses:**
- `submitted` → `reviewing`
- `reviewing` → `accepted` or `rejected`

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "app_789xyz",
    "status": "accepted",
    "updatedAt": "2025-10-17T16:00:00Z"
  },
  "message": "Application status updated"
}
```

---

## Saved Opportunities Endpoints

### Save Opportunity

Save/bookmark an opportunity (students only).

**Endpoint:** `POST /opportunities/{opportunityId}/save`

**Headers:** Requires authentication (student role)

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Opportunity saved"
}
```

---

### Unsave Opportunity

Remove saved opportunity (students only).

**Endpoint:** `DELETE /opportunities/{opportunityId}/save`

**Headers:** Requires authentication (student role)

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Opportunity unsaved"
}
```

---

### Get Saved Opportunities

Get all saved opportunities for authenticated student.

**Endpoint:** `GET /opportunities/saved`

**Headers:** Requires authentication (student role)

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "opp_123abc",
      "title": "Software Engineering Intern",
      "company": {
        "companyName": "TechCorp Spain",
        "logoUrl": "https://cdn.studentboard.me/logos/company_def456.png"
      },
      "location": "Madrid, Spain",
      "type": "internship",
      "savedAt": "2025-10-17T12:00:00Z"
    }
  ]
}
```

---

## Messaging Endpoints

### Get Conversations

Get all conversations for authenticated user.

**Endpoint:** `GET /conversations`

**Headers:** Requires authentication

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "conv_456def",
      "opportunity": {
        "id": "opp_123abc",
        "title": "Software Engineering Intern"
      },
      "otherUser": {
        "id": "company_def456",
        "name": "TechCorp Spain",
        "photoUrl": "https://cdn.studentboard.me/logos/company_def456.png"
      },
      "lastMessage": {
        "content": "When can you start?",
        "sentAt": "2025-10-17T14:00:00Z"
      },
      "unreadCount": 2,
      "updatedAt": "2025-10-17T14:00:00Z"
    }
  ]
}
```

---

### Get Messages

Get all messages in a conversation.

**Endpoint:** `GET /conversations/{conversationId}/messages`

**Headers:** Requires authentication

**Query Parameters:**
- `page`, `limit`: Pagination

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "msg_123",
      "senderId": "company_def456",
      "content": "When can you start?",
      "readAt": null,
      "createdAt": "2025-10-17T14:00:00Z"
    },
    {
      "id": "msg_122",
      "senderId": "user_abc123",
      "content": "I'm very interested in this position",
      "readAt": "2025-10-17T13:45:00Z",
      "createdAt": "2025-10-17T13:30:00Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 50,
    "total": 5
  }
}
```

---

### Send Message

Send a message in a conversation.

**Endpoint:** `POST /conversations/{conversationId}/messages`

**Headers:** Requires authentication

**Request Body:**
```json
{
  "content": "I can start on January 15th, 2026"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "msg_124",
    "senderId": "user_abc123",
    "content": "I can start on January 15th, 2026",
    "createdAt": "2025-10-17T14:30:00Z"
  }
}
```

---

### Mark Messages as Read

Mark messages as read.

**Endpoint:** `PUT /conversations/{conversationId}/read`

**Headers:** Requires authentication

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Messages marked as read"
}
```

---

## File Upload Endpoints

### Get Upload URL

Get pre-signed URL for file upload.

**Endpoint:** `POST /uploads/presigned-url`

**Headers:** Requires authentication

**Request Body:**
```json
{
  "fileType": "cv",
  "fileName": "john_doe_cv.pdf",
  "contentType": "application/pdf"
}
```

**Valid File Types:**
- `cv`: Student CV/resume (PDF only, max 10MB)
- `profile-photo`: Profile photo (JPEG, PNG, WebP, max 2MB)
- `company-logo`: Company logo (JPEG, PNG, SVG, WebP, max 2MB)

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "uploadUrl": "https://s3.amazonaws.com/bucket/...",
    "fileUrl": "https://cdn.studentboard.me/cvs/user_abc123.pdf",
    "expiresAt": "2025-10-17T15:00:00Z"
  }
}
```

**Usage:**
1. Get pre-signed URL from this endpoint
2. Upload file directly to `uploadUrl` using PUT request
3. Save `fileUrl` to user profile

---

## Search Endpoints

### Search Opportunities

Advanced search with filters.

**Endpoint:** `GET /search/opportunities`

**Query Parameters:**
- `q` (string): Search query
- `type`, `location`, `locationType`: Filters
- `skills` (array): Required skills
- `page`, `limit`: Pagination

**Response (200 OK):**
Same as List Opportunities

---

### Autocomplete

Get search suggestions.

**Endpoint:** `GET /search/autocomplete`

**Query Parameters:**
- `q` (string): Partial query
- `type` (string): What to search (opportunities, companies, locations)

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "suggestions": [
      "Software Engineer",
      "Software Engineering Intern",
      "Software Developer"
    ]
  }
}
```

---

## Analytics Endpoints

### Track Event

Track user event for analytics.

**Endpoint:** `POST /analytics/events`

**Headers:** Requires authentication (optional for anonymous events)

**Request Body:**
```json
{
  "event": "opportunity_viewed",
  "properties": {
    "opportunityId": "opp_123abc",
    "source": "search"
  }
}
```

**Response (200 OK):**
```json
{
  "success": true
}
```

---

## Notification Endpoints

### Get Notifications

Get user notifications.

**Endpoint:** `GET /notifications`

**Headers:** Requires authentication

**Query Parameters:**
- `unread` (boolean): Filter unread only
- `page`, `limit`: Pagination

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "notif_123",
      "type": "application_status_changed",
      "title": "Application Update",
      "message": "Your application to TechCorp has been reviewed",
      "data": {
        "applicationId": "app_789xyz",
        "opportunityId": "opp_123abc"
      },
      "readAt": null,
      "createdAt": "2025-10-17T15:00:00Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 5,
    "unreadCount": 2
  }
}
```

---

### Mark Notification as Read

**Endpoint:** `PUT /notifications/{notificationId}/read`

**Headers:** Requires authentication

**Response (200 OK):**
```json
{
  "success": true
}
```

---

## Error Responses

All endpoints may return these error responses:

### 400 Bad Request
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": [
      {
        "field": "email",
        "message": "Invalid email format"
      }
    ]
  }
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Authentication required"
  }
}
```

### 403 Forbidden
```json
{
  "success": false,
  "error": {
    "code": "FORBIDDEN",
    "message": "You don't have permission to access this resource"
  }
}
```

### 404 Not Found
```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "Resource not found"
  }
}
```

### 429 Too Many Requests
```json
{
  "success": false,
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Too many requests. Please try again later.",
    "retryAfter": 60
  }
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "error": {
    "code": "INTERNAL_ERROR",
    "message": "An unexpected error occurred. Please try again later.",
    "requestId": "req_abc123"
  }
}
```

---

## Rate Limiting

**General API:** 100 requests per minute per IP
**Authentication:** 5 requests per minute per IP
**File Uploads:** 10 requests per hour per user

Headers included in responses:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1634567890
```

---

## Pagination

All list endpoints support pagination:

**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 20, max: 100)

**Response Meta:**
```json
{
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "totalPages": 8
  }
}
```

---

## Versioning

API version is included in the URL: `/v1/`

Breaking changes will increment the version number. Old versions will be supported for 12 months after deprecation notice.

---

## Webhooks (Future)

For enterprise customers, webhooks will be available for:
- New applications
- Application status changes
- New messages

Documentation to be added when feature is implemented.

---

**Document Version:** 1.0
**Last Updated:** October 2025
**API Version:** v1
