# HireSure Employer Portal

A decentralized identity management MVP built with React, TypeScript, and Tailwind CSS. This portal allows employers to issue verifiable credentials (VCs) to workers and tracks issuance on a mock immutable ledger.

## Features

- **Issue Credentials**: Multi-step wizard to create, sign, and issue employment references.
- **File Upload**: Integrated drag-and-drop file upload for supporting documents (contracts, ID proofs).
- **Audit Log**: Visual representation of the ledger history with transaction hashes.
- **Responsive UI**: Clean, modern interface built with Tailwind CSS.
- **JSON Preview**: View the underlying W3C Verifiable Credential data structure.

## Tech Stack

- **Framework**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## Getting Started

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Run Development Server**
    ```bash
    npm start
    ```

3.  **Build for Production**
    ```bash
    npm run build
    ```

## Project Structure

- `components/`: Reusable UI components (Sidebar, IssueForm, AuditLog).
- `types.ts`: TypeScript interfaces for consistent data typing.
- `App.tsx`: Main layout controller handling navigation state.

## Usage Guide

1.  **Dashboard**: Landing page (placeholder).
2.  **Issue Credential**: 
    - Fill in worker details.
    - Add verified skills.
    - **Upload files** using the dashed box area.
    - Review the "Cryptographic Payload" in step 2.
    - Click "Sign & Issue".
3.  **Audit Log**: View history of issued credentials.
