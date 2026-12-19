# EyeLevel Growth Studio — Project Agent Rules

## Permanent Frontend UI Lock

The existing EyeLevel public website UI is approved company work.

**NEVER independently change:**
- Existing frontend design
- Page layouts
- Section composition
- Section order
- Typography
- Font sizes
- Font weights
- Colors
- Backgrounds
- Input styling
- Labels
- Button designs
- Border radius
- Card dimensions
- Padding and margins
- Responsive layouts
- Animations
- Decorative graphics

Backend functionality, API integration, and dynamic data binding **do not** authorize frontend redesign.

Any future visual modification requires **explicit user approval before implementation**.

## Resume Storage Privacy

- Never store applicant resumes in the public blog media bucket (`S3_BUCKET` / `S3_PUBLIC_BASE_URL`).
- Local development uses private filesystem storage (`RESUME_STORAGE_DRIVER=local` under `backend/storage/resumes/`, gitignored and never served statically).
- Production uses private S3 storage (`RESUME_STORAGE_DRIVER=s3` with `S3_RESUMES_BUCKET`) and fails closed if unconfigured.
