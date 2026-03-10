# Missai Backend Integration Roadmap (Encore)

This document outlines the required API endpoints and data structures needed to support the high-fidelity frontend of the Missai Investigation Platform.

## 1. Authentication Service (`auth`)
*   `POST /auth/signup`: Create a new user account (family, volunteer, or organization).
*   `POST /auth/signin`: Authenticate user and return JWT + user profile.
*   `POST /auth/verify`: Verify email/phone using a code.
*   `POST /auth/reset-password`: Request and process password reset.
*   `GET /auth/me`: Retrieve current authenticated user profile.

## 2. Cases Service (`cases`)
*   `GET /cases`: List public missing person cases with filtering (region, age, status).
*   `GET /cases/:id`: Get detailed information for a specific case.
*   `POST /cases`: Create a new investigation case (requires authentication).
*   `PATCH /cases/:id`: Update case details or status.
*   `GET /cases/dashboard`: Get cases specific to the logged-in user (as reporter or contributor).

## 3. Investigation Service (`investigation`)
*   `GET /investigation/:caseId/agents`: Get real-time status and logs of AI agents (Tracker, Vision, etc.).
*   `GET /investigation/:caseId/leads`: Retrieve AI-generated leads and their confidence scores.
*   `GET /investigation/:caseId/evidence`: List verified evidence items (images, documents, sightings).
*   `POST /investigation/:caseId/report-sighting`: Submit a new sighting lead.

## 4. Blockchain Service (`blockchain`)
*   `GET /blockchain/stats`: Global platform stats (total reunions, verified cases on-chain).
*   `GET /blockchain/cases/:caseId`: Get the immutable on-chain record for a specific case (Polygon/Base).
*   `GET /blockchain/wallet`: Get the user's token balance and transaction history (for contributors).

## 5. Support & Community (`support`)
*   `POST /support/contact`: Send a support inquiry.
*   `POST /support/report-issue`: Submit a technical bug report.
*   `GET /forum/categories`: List discussion categories.
*   `GET /forum/threads`: List active discussion threads.

## 6. Resources & Partners (`resources`)
*   `GET /resources/blog`: Retrieve latest platform updates.
*   `GET /resources/reports`: Get research papers and impact reports.
*   `GET /partners/list`: List official NGO and law enforcement partners.

---

### Data Model Suggestions (Encore)

```go
type Case struct {
    ID          string    `json:"id"`
    FullName    string    `json:"full_name"`
    Age         int       `json:"age"`
    LastSeenLoc string    `json:"last_seen_location"`
    Description string    `json:"description"`
    Status      string    `json:"status"` // open, found, archived
    CreatedAt   time.Time `json:"created_at"`
    OnChainHash string    `json:"on_chain_hash"`
}

type AILead struct {
    ID          string  `json:"id"`
    CaseID      string  `json:"case_id"`
    AgentType   string  `json:"agent_type"` // vision, tracker, etc.
    Confidence  float64 `json:"confidence"`
    Summary     string  `json:"summary"`
    Status      string  `json:"status"` // verified, pending, rejected
}
```

This roadmap should be used to build the Encore services in the next phase of development.
