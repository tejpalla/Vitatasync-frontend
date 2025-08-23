# VitaSync Blood Bank Management System — API Reference

_Generated on 2025-08-23 15:05:09_

This document aggregates API endpoints from the source code and Postman collection, and lists Entity schemas and DTOs parsed from Java files.

## Endpoints

### From Postman Collection

**POST** `http://localhost:8080/api/auth/register`  
_Description_: Sign-in  

**Sample Request Body (from Postman)**:

```json
{
  "name": "John Patient",
  "email": "patient@example.com",
  "password": "patient123",
  "phone": "9876543210",
  "address": "456 Patient Avenue",
  "city": "Boston",
  "bloodType": "A_POSITIVE",
  "role": "PATIENT"
}
```



**POST** `http://localhost:8080/api/auth/login`  
_Description_: Login  
_Headers_: Authorization

**Sample Request Body (from Postman)**:

```json
{
  "email": "patient@example.com",
  "password": "patient123"
}
```



**GET** `http://localhost:8080/api/users/2`  
_Description_: GetUserById  
_Headers_: Authorization


**GET** `http://localhost:8080/api/users/getall`  
_Description_: GetAllUsers  
_Headers_: Authorization


**PUT** `http://localhost:8080/api/users/1`  
_Description_: UpdateUser  
_Headers_: Authorization

**Sample Request Body (from Postman)**:

```json
{
  "name": "John Updated",
  "phone": "9876543210",
  "address": "456 Updated St",
  "city": "Boston",
  "isAvailable": true
}
```



**POST** `http://localhost:8080/api/transfusion-requests?patientId=3`  
_Description_: transfusion-request  
_Headers_: Authorization

**Sample Request Body (from Postman)**:

```json
{
  "patientName": "John Emergency Patient",
  "bloodType": "O_POSITIVE",
  "unitsNeeded": 2,
  "urgency": "HIGH",
  "hospitalName": "City General Hospital",
  "hospitalAddress": "123 Hospital St, New York",
  "contactNumber": "1234567890",
  "requiredBy": "2025-08-25T10:00:00",
  "medicalR …
```



**GET** `http://localhost:8080/api/transfusion-requests/5`  
_Description_: transfusion-getbyId  
_Headers_: Authorization


**GET** `http://localhost:8080/api/transfusion-requests`  
_Description_: Get_all_Requests  
_Headers_: Authorization


**GET** `http://localhost:8080/api/matching/donors-for-request/6`  
_Description_: FindingMatch_By-PatientId  
_Headers_: Authorization


**POST** `http://localhost:8080/api/donation-responses`  
_Description_: DonorResponseToRequest  
_Headers_: Authorization

**Sample Request Body (from Postman)**:

```json
{
  "donorId": 4,
  "requestId": 6,
  "status": "INTERESTED",
  "message": "I am available to donate."
}
```



**GET** `http://localhost:8080/api/transfusion-requests`  
_Description_: GetDonorsReponses  
_Headers_: Authorization


**GET** `http://localhost:8080/api/donation-responses/request/6`  
_Description_: gettingTransfusionRequestByTransID  
_Headers_: Authorization


**PUT** `http://localhost:8080/api/donation-responses/1/status?status=CONFIRMED`  
_Description_: UpdateDonoratinStatus  
_Headers_: Authorization


**GET** `http://localhost:8080/api/dashboard/stats`  
_Description_: Dashboard_Stats  
_Headers_: Authorization


**GET** `None`  
_Description_: Dashboard-recent-Activities  


**GET** `http://localhost:8080/api/dashboard/urgent-requests`  
_Description_: DashBoard_Urget-requests  
_Headers_: Authorization


### From Source Code (@RestController)

**Controller:** `AuthController`  
_Base path(s)_: /

- **GET** `/api/auth` → `register(request: RegisterRequest [@Valid, @RequestBody])`


**Controller:** `DashboardController`  
_Base path(s)_: /



**Controller:** `DonationResponseController`  
_Base path(s)_: /



**Controller:** `MatchingController`  
_Base path(s)_: /



**Controller:** `TransfusionRequestController`  
_Base path(s)_: /



**Controller:** `UserController`  
_Base path(s)_: /



**Controller:** `GlobalExceptionHandler`  
_Base path(s)_: /



## Schemas (Entities)

### `BloodBank`  
_Package_: `com.vitasync.entity`  
_Table_: `blood_banks`
_Id field(s)_: id, name, address, phone

**Fields**:

| Name | Type | Annotations |
|------|------|-------------|
| id | Long | @AllArgsConstructor, @Data, @Entity, @GeneratedValue(strategy = GenerationType.IDENTITY), @Id, @NoArgsConstructor, @NotBlank, @Table(name = "blood_banks") |
| name | String | @AllArgsConstructor, @Column(name = "name", nullable = false), @Data, @Entity, @GeneratedValue(strategy = GenerationType.IDENTITY), @Id, @NoArgsConstructor, @NotBlank, @Table(name = "blood_banks") |
| address | String | @AllArgsConstructor, @Column, @Column(name = "address", nullable = false), @Column(name = "name", nullable = false), @Data, @Entity, @GeneratedValue(strategy = GenerationType.IDENTITY), @Id, @NoArgsConstructor, @NotBlank, @Table(name = "blood_banks") |
| phone | String | @Column(name = "address", nullable = false), @Column(name = "name", nullable = false), @Column(name = "phone"), @ElementCollec, @GeneratedValue(strategy = GenerationType.IDENTITY), @Id, @NotBlank |
| availableBloodTypes | Set<BloodType> | @CollectionTable(name = "blood_bank_available_types"), @Column, @Column(name = "address", nullable = false), @Column(name = "blood_type"), @Column(name = "name", nullable = false), @Column(name = "phone"), @ElementCollection(targetClass = BloodType.class), @Enumerated(EnumType.STRING), @NotBlank |
| operatingHours | String | @CollectionTable(name = "blood_bank_available_types"), @Column, @Column(name = "blood_type"), @Column(name = "operating_hours"), @Column(name = "phone"), @ElementCollection(targetClass = BloodType.class), @Enumerated(EnumType.STRING) |
| latitude | Double | @CollectionTable(name = "blood_bank_available_types"), @Column, @Column(name = "blood_type"), @Column(name = "latitude"), @Column(name = "operating_hours"), @Enumerated(EnumType.STRING) |
| longitude | Double | @CollectionTable(name = "blood_bank_available_types"), @Column(name = "blood_type"), @Column(name = "latitude"), @Column(name = "longitude"), @Column(name = "operating_hours") |


### `DonationResponse`  
_Package_: `com.vitasync.entity`  
_Table_: `donation_responses`
_Id field(s)_: id, donor, request

**Fields**:

| Name | Type | Annotations |
|------|------|-------------|
| id | Long | @AllArgsConstructor, @Data, @Entity, @GeneratedValue(strategy = GenerationType.IDENTITY), @Id, @ManyToOne, @NoArgsConstructor, @Table(name = "donation_responses") |
| donor | User | @AllArgsConstructor, @Data, @Entity, @GeneratedValue(strategy = GenerationType.IDENTITY), @Id, @JoinColumn(name = "donor_id", nullable = false), @ManyToOne, @ManyToOne(fetch = FetchType.LAZY), @NoArgsConstructor, @Table(name = "donation_responses") |
| request | TransfusionRequest | @AllArgsConstructor, @Data, @Enumerated, @GeneratedValue(strategy = GenerationType.IDENTITY), @Id, @JoinColumn(name = "donor_id", nullable = false), @JoinColumn(name = "request_id", nullable = false), @ManyToOne(fetch = FetchType.LAZY), @NoArgsConstructor |
| status | DonationStatus | @Column, @Column(name = "status", nullable = false), @Enumerated(EnumType.STRING), @JoinColumn(name = "donor_id", nullable = false), @JoinColumn(name = "request_id", nullable = false), @ManyToOne(fetch = FetchType.LAZY) |
| donorNotes | String | @Column, @Column(name = "donor_notes", length = 500), @Column(name = "status", nullable = false), @Enumerated(EnumType.STRING), @JoinColumn(name = "request_id", nullable = false), @ManyToOne(fetch = FetchType.LAZY) |
| scheduledDate | LocalDateTime | @Column, @Column(name = "donor_notes", length = 500), @Column(name = "scheduled_date"), @Column(name = "status", nullable = false), @Enumerated(EnumType.STRING), @JoinColumn(name = "request_id", nullable = false) |
| donationDate | LocalDateTime | @Column, @Column(name = "donation_date"), @Column(name = "donor_notes", length = 500), @Column(name = "scheduled_date"), @Column(name = "status", nullable = false), @Enumerated(EnumType.STRING) |


### `TransfusionRequest`  
_Package_: `com.vitasync.entity`  
_Table_: `transfusion_requests`
_Id field(s)_: id, patient, patientName, bloodType

**Fields**:

| Name | Type | Annotations |
|------|------|-------------|
| id | Long | @AllArgsConstructor, @Data, @Entity, @GeneratedValue(strategy = GenerationType.IDENTITY), @Id, @ManyToOne, @NoArgsConstructor, @Table(name = "transfusion_requests") |
| patient | User | @AllArgsConstructor, @Data, @Entity, @GeneratedValue(strategy = GenerationType.IDENTITY), @Id, @JoinColumn(name = "patient_id"), @ManyToOne(fetch = FetchType.LAZY), @NoArgsConstructor, @NotBlank, @Table(name = "transfusion_requests") |
| patientName | String | @AllArgsConstructor, @Column(name = "patient_name"), @Data, @Enumerated, @GeneratedValue(strategy = GenerationType.IDENTITY), @Id, @JoinColumn(name = "patient_id"), @ManyToOne(fetch = FetchType.LAZY), @NoArgsConstructor, @NotBlank |
| bloodType | BloodType | @Column(name = "blood_type", nullable = false), @Column(name = "patient_name"), @Enumerated(EnumType.STRING), @GeneratedValue(strategy = GenerationType.IDENTITY), @Id, @JoinColumn(name = "patient_id"), @ManyToOne(fetch = FetchType.LAZY), @NotBlank, @Positive |
| unitsRequired | Integer | @Column(name = "blood_type", nullable = false), @Column(name = "patient_name"), @Column(name = "units_required"), @Enumerated, @Enumerated(EnumType.STRING), @JoinColumn(name = "patient_id"), @NotBlank, @Positive |
| urgency | Urgency | @Column(name = "blood_type", nullable = false), @Column(name = "patient_name"), @Column(name = "units_required"), @Column(name = "urgency", nullable = false), @Enumerated(EnumType.STRING), @NotBlank, @Positive |
| hospitalName | String | @Column, @Column(name = "blood_type", nullable = false), @Column(name = "hospital_name"), @Column(name = "units_required"), @Column(name = "urgency", nullable = false), @Enumerated(EnumType.STRING), @NotBlank, @Positive |
| hospitalAddress | String | @Column(name = "hospital_address"), @Column(name = "hospital_name"), @Column(name = "units_required"), @Column(name = "urgency", nullable = false), @Enumerated(EnumType.STRING), @NotBlank, @Pattern, @Positive |
| contactNumber | String | @Column, @Column(name = "contact_number"), @Column(name = "hospital_address"), @Column(name = "hospital_name"), @Column(name = "urgency", nullable = false), @Enumerated(EnumType.STRING), @NotBlank, @Pattern(regexp = "\\+?[0-9]{10,15}") |
| medicalReason | String | @Column(name = "contact_number"), @Column(name = "hospital_address"), @Column(name = "hospital_name"), @Column(name = "medical_reason", length = 500), @Enumerated, @NotBlank, @Pattern(regexp = "\\+?[0-9]{10,15}") |
| requiredByDate | LocalDateTime | @Column, @Column(name = "contact_number"), @Column(name = "medical_reason", length = 500), @Column(name = "required_by_date"), @Column(name = "status", nullable = false), @Enumerated(EnumType.STRING), @Future |


### `User`  
_Package_: `com.vitasync.entity`  
_Table_: `users`
_Id field(s)_: id, name, email, phone

**Fields**:

| Name | Type | Annotations |
|------|------|-------------|
| id | Long | @AllArgsConstructor, @Data, @Entity, @GeneratedValue(strategy = GenerationType.IDENTITY), @Id, @NoArgsConstructor, @NotBlank, @Table(name = "users") |
| name | String | @AllArgsConstructor, @Data, @Entity, @GeneratedValue(strategy = GenerationType.IDENTITY), @Id, @NoArgsConstructor, @NotBlank, @NotBlank(message = "Name is required"), @Table(name = "users") |
| email | String | @AllArgsConstructor, @Data, @Email(message = "Please provide a valid email address"), @Entity, @GeneratedValue(strategy = GenerationType.IDENTITY), @Id, @NoArgsConstructor, @NotBlank, @NotBlank(message = "Email is required"), @NotBlank(message = "Name is required"), @Table(name = "users") |
| phone | String | @Email(message = "Please provide a valid email address"), @GeneratedValue(strategy = GenerationType.IDENTITY), @Id, @NotBlank, @NotBlank(message = "Email is required"), @NotBlank(message = "Name is required"), @NotBlank(message = "Phone number is required"), @Pattern(regexp = "^\\+?[1-9][0-9]{7,14}$", message = "Please provide a valid phone number") |
| password | String | @Email(message = "Please provide a valid email address"), @NotBlank(message = "Password is required"), @NotBlank(message = "Phone number is required"), @Pattern(regexp = "^\\+?[1-9][0-9]{7,14}$", message = "Please provide a valid phone number"), @Size(min = 8, message = "Password must be at least 8 characters long") |
| city | String | @NotBlank(message = "Password is required"), @Pattern(regexp = "^\\+?[1-9][0-9]{7,14}$", message = "Please provide a valid phone number"), @Size(min = 8, message = "Password must be at least 8 characters long") |
| address | String | @Enumerated, @NotBlank(message = "Password is required"), @Size(min = 8, message = "Password must be at least 8 characters long") |
| bloodType | BloodType | @Enumerated(EnumType.STRING), @NotBlank(message = "Password is required"), @NotNull, @Size(min = 8, message = "Password must be at least 8 characters long") |
| role | UserRole | @Enumerated(EnumType.STRING), @NotBlank(message = "Password is required"), @NotNull(message = "Role is required"), @Size(min = 8, message = "Password must be at least 8 characters long") |
| longitude | Double | @Enumerated(EnumType.STRING), @NotNull(message = "Role is required") |
| latitude | Double | @Enumerated(EnumType.STRING), @NotNull(message = "Role is required") |
| lastDonationDate | LocalDate | @CreationTimes, @Enumerated(EnumType.STRING), @NotNull(message = "Role is required") |
| createdAt | LocalDate | @CreationTimestamp, @Enumerated(EnumType.STRING), @NotNull(message = "Role is required"), @UpdateTimesta |
| updatedAt | LocalDate | @Column, @CreationTimestamp, @Enumerated(EnumType.STRING), @UpdateTimestamp |
| transfusionFrequencyDays | Integer | @Column, @Column(name = "auto_schedule_enabled"), @Column(name = "transfusion_frequency_days"), @CreationTimestamp, @UpdateTimestamp |
| nextTransfusionDate | LocalDate | @Column, @Column(name = "auto_schedule_enabled"), @Column(name = "next_transfusion_date"), @Column(name = "transfusion_frequency_days"), @UpdateTimestamp |
| preferredHospitalName | String | @Column, @Column(name = "auto_schedule_enabled"), @Column(name = "next_transfusion_date"), @Column(name = "preferred_hospital_name"), @Column(name = "transfusion_frequency_days") |
| preferredHospitalAddress | String | @Column(name = "next_transfusion_date"), @Column(name = "preferred_hospital_address"), @Column(name = "preferred_hospital_name"), @Column(name = "transfusion_frequency_days") |


## DTOs (Requests/Responses)

### `AuthRequest`  
_Package_: `com.vitasync.dto`

**Fields**:

| Name | Type | Annotations |
|------|------|-------------|
| email | String | @Data, @Email(message = "Please provide a valid email"), @NotBlank, @NotBlank(message = "Email is required") |
| password | String | @Data, @Email(message = "Please provide a valid email"), @NotBlank(message = "Email is required"), @NotBlank(message = "Password is required") |


### `AuthResponse`  
_Package_: `com.vitasync.dto`

**Fields**:

| Name | Type | Annotations |
|------|------|-------------|
| token | String | @AllArgsConstructor, @Data, @NoArgsConstructor |
| user | UserResponse | @AllArgsConstructor, @Data, @NoArgsConstructor |
| message | String | @AllArgsConstructor, @Data, @NoArgsConstructor |


### `DashboardStatsDto`  
_Package_: `com.vitasync.dto`

**Fields**:

| Name | Type | Annotations |
|------|------|-------------|
| totalDonors | Long | @Data |
| activeDonors | Long | @Data |
| totalRequests | Long | @Data |
| urgentRequests | Long | @Data |
| successfulMatches | Long | @Data |
| successRate | Double | @Data |


### `DonationResponseDto`  
_Package_: `com.vitasync.dto`

**Fields**:

| Name | Type | Annotations |
|------|------|-------------|
| id | Long | @Data, @NotNull |
| donorId | Long | @Data, @NotNull(message = "Donor ID is required") |
| donorName | String | @Data, @NotNull, @NotNull(message = "Donor ID is required") |
| requestId | Long | @Data, @NotNull, @NotNull(message = "Donor ID is required"), @NotNull(message = "Request ID is required") |
| status | DonationStatus | @Data, @NotNull(message = "Donor ID is required"), @NotNull(message = "Request ID is required"), @NotNull(message = "Status is required") |
| donorNotes | String | @NotNull(message = "Donor ID is required"), @NotNull(message = "Request ID is required"), @NotNull(message = "Status is required") |
| scheduledDate | LocalDateTime | @NotNull(message = "Request ID is required"), @NotNull(message = "Status is required") |
| donationDate | LocalDateTime | @NotNull(message = "Request ID is required"), @NotNull(message = "Status is required") |
| createdAt | LocalDateTime | @NotNull(message = "Request ID is required"), @NotNull(message = "Status is required") |


### `DonorMatchDto`  
_Package_: `com.vitasync.dto`

**Fields**:

| Name | Type | Annotations |
|------|------|-------------|
| donorId | Long | @Data |
| name | String | @Data |
| bloodType | BloodType | @Data |
| city | String | @Data |
| lastDonationDate | LocalDate | @Data |
| distance | String | @Data |
| isAvailable | Boolean | @Data |
| matchScore | Integer | @Data |


### `RegisterRequest`  
_Package_: `com.vitasync.dto`

**Fields**:

| Name | Type | Annotations |
|------|------|-------------|
| name | String | @Data, @NotBlank, @NotBlank(message = "Name is required") |
| email | String | @Data, @Email(message = "Please provide a valid email"), @NotBlank, @NotBlank(message = "Email is required"), @NotBlank(message = "Name is required") |
| password | String | @Data, @Email(message = "Please provide a valid email"), @NotBlank, @NotBlank(message = "Email is required"), @NotBlank(message = "Name is required"), @NotBlank(message = "Password is required") |
| phone | String | @Email(message = "Please provide a valid email"), @NotBlank(message = "Email is required"), @NotBlank(message = "Name is required"), @NotBlank(message = "Password is required"), @NotBlank(message = "Phone number is required"), @Pattern(regexp = "^\\+?[1-9][0-9]{7,14}$", message = "Please provide a valid phone number") |
| bloodType | String | @NotBlank(message = "Password is required"), @NotBlank(message = "Phone number is required"), @Pattern(regexp = "^\\+?[1-9][0-9]{7,14}$", message = "Please provide a valid phone number") |
| role | String | @NotBlank(message = "Password is required"), @NotBlank(message = "Phone number is required"), @Pattern(regexp = "^\\+?[1-9][0-9]{7,14}$", message = "Please provide a valid phone number") |
| longitude | Double | @NotBlank(message = "Phone number is required"), @Pattern(regexp = "^\\+?[1-9][0-9]{7,14}$", message = "Please provide a valid phone number") |
| latitude | Double | @NotBlank(message = "Phone number is required"), @Pattern(regexp = "^\\+?[1-9][0-9]{7,14}$", message = "Please provide a valid phone number") |
| transfusionFrequencyDays | Integer |  |
| nextTransfusionDate | LocalDate |  |
| preferredHospitalName | String |  |
| preferredHospitalAddress | String |  |


### `TransfusionRequestDto`  
_Package_: `com.vitasync.dto`

**Fields**:

| Name | Type | Annotations |
|------|------|-------------|
| id | Long | @Data, @NotBlank |
| patientName | String | @Data, @NotBlank(message = "Patient name is required"), @NotNull |
| bloodType | BloodType | @Data, @NotBlank(message = "Patient name is required"), @NotNull(message = "Blood type is required"), @Positive |
| unitsRequired | Integer | @Data, @NotBlank(message = "Patient name is required"), @NotNull, @NotNull(message = "Blood type is required"), @Positive(message = "Units required must be positive") |
| urgency | Urgency | @NotBlank, @NotBlank(message = "Patient name is required"), @NotNull(message = "Blood type is required"), @NotNull(message = "Urgency is required"), @Positive(message = "Units required must be positive") |
| hospitalName | String | @NotBlank(message = "Hospital name is required"), @NotNull(message = "Blood type is required"), @NotNull(message = "Urgency is required"), @Positive(message = "Units required must be positive") |
| hospitalAddress | String | @NotBlank(message = "Hospital name is required"), @NotNull(message = "Urgency is required"), @Pattern, @Positive(message = "Units required must be positive") |
| contactNumber | String | @NotBlank(message = "Hospital name is required"), @NotNull(message = "Urgency is required"), @Pattern(regexp = "\\+?[0-9]{10,15}", message = "Invalid contact number") |
| medicalReason | String | @NotBlank(message = "Hospital name is required"), @Pattern(regexp = "\\+?[0-9]{10,15}", message = "Invalid contact number") |
| status | RequestStatus | @Future, @NotBlank(message = "Hospital name is required"), @Pattern(regexp = "\\+?[0-9]{10,15}", message = "Invalid contact number") |
| requiredByDate | LocalDateTime | @Future(message = "Required date must be in the future"), @Pattern(regexp = "\\+?[0-9]{10,15}", message = "Invalid contact number") |
| createdAt | LocalDateTime | @Future(message = "Required date must be in the future") |
| responseCount | Integer | @Future(message = "Required date must be in the future") |
| matchingDonorsCount | Integer | @Future(message = "Required date must be in the future") |


### `UpdateUserRequest`  
_Package_: `com.vitasync.dto`

**Fields**:

| Name | Type | Annotations |
|------|------|-------------|
| name | String | @Data |
| phone | String | @Data |
| address | String | @Data |
| city | String | @Data |
| isAvailable | Boolean | @Data |


### `UserResponse`  
_Package_: `com.vitasync.dto`

**Fields**:

| Name | Type | Annotations |
|------|------|-------------|
| id | Long | @AllArgsConstructor, @Data, @NoArgsConstructor |
| name | String | @AllArgsConstructor, @Data, @NoArgsConstructor |
| email | String | @AllArgsConstructor, @Data, @NoArgsConstructor |
| phone | String | @AllArgsConstructor, @Data, @NoArgsConstructor |
| city | String | @AllArgsConstructor, @Data, @NoArgsConstructor |
| address | String | @AllArgsConstructor, @Data, @NoArgsConstructor |
| bloodType | BloodType | @AllArgsConstructor, @Data, @NoArgsConstructor |
| role | UserRole | @AllArgsConstructor, @Data, @NoArgsConstructor |
| longitude | Double | @AllArgsConstructor, @Data, @NoArgsConstructor |
| latitude | Double | @AllArgsConstructor |
| isAvailable | Boolean |  |
| lastDonationDate | java.time.LocalDate |  |
| createdAt | java.time.LocalDate |  |
| updatedAt | java.time.LocalDate |  |
| autoScheduleEnabled | Boolean |  |
| transfusionFrequencyDays | Integer |  |
| nextTransfusionDate | java.time.LocalDate |  |
| preferredHospitalName | String |  |
| preferredHospitalAddress | String |  |


### `DonationResponse`  
_Package_: `com.vitasync.entity`

**Fields**:

| Name | Type | Annotations |
|------|------|-------------|
| id | Long | @AllArgsConstructor, @Data, @Entity, @GeneratedValue(strategy = GenerationType.IDENTITY), @Id, @ManyToOne, @NoArgsConstructor, @Table(name = "donation_responses") |
| donor | User | @AllArgsConstructor, @Data, @Entity, @GeneratedValue(strategy = GenerationType.IDENTITY), @Id, @JoinColumn(name = "donor_id", nullable = false), @ManyToOne, @ManyToOne(fetch = FetchType.LAZY), @NoArgsConstructor, @Table(name = "donation_responses") |
| request | TransfusionRequest | @AllArgsConstructor, @Data, @Enumerated, @GeneratedValue(strategy = GenerationType.IDENTITY), @Id, @JoinColumn(name = "donor_id", nullable = false), @JoinColumn(name = "request_id", nullable = false), @ManyToOne(fetch = FetchType.LAZY), @NoArgsConstructor |
| status | DonationStatus | @Column, @Column(name = "status", nullable = false), @Enumerated(EnumType.STRING), @JoinColumn(name = "donor_id", nullable = false), @JoinColumn(name = "request_id", nullable = false), @ManyToOne(fetch = FetchType.LAZY) |
| donorNotes | String | @Column, @Column(name = "donor_notes", length = 500), @Column(name = "status", nullable = false), @Enumerated(EnumType.STRING), @JoinColumn(name = "request_id", nullable = false), @ManyToOne(fetch = FetchType.LAZY) |
| scheduledDate | LocalDateTime | @Column, @Column(name = "donor_notes", length = 500), @Column(name = "scheduled_date"), @Column(name = "status", nullable = false), @Enumerated(EnumType.STRING), @JoinColumn(name = "request_id", nullable = false) |
| donationDate | LocalDateTime | @Column, @Column(name = "donation_date"), @Column(name = "donor_notes", length = 500), @Column(name = "scheduled_date"), @Column(name = "status", nullable = false), @Enumerated(EnumType.STRING) |


### `TransfusionRequest`  
_Package_: `com.vitasync.entity`

**Fields**:

| Name | Type | Annotations |
|------|------|-------------|
| id | Long | @AllArgsConstructor, @Data, @Entity, @GeneratedValue(strategy = GenerationType.IDENTITY), @Id, @ManyToOne, @NoArgsConstructor, @Table(name = "transfusion_requests") |
| patient | User | @AllArgsConstructor, @Data, @Entity, @GeneratedValue(strategy = GenerationType.IDENTITY), @Id, @JoinColumn(name = "patient_id"), @ManyToOne(fetch = FetchType.LAZY), @NoArgsConstructor, @NotBlank, @Table(name = "transfusion_requests") |
| patientName | String | @AllArgsConstructor, @Column(name = "patient_name"), @Data, @Enumerated, @GeneratedValue(strategy = GenerationType.IDENTITY), @Id, @JoinColumn(name = "patient_id"), @ManyToOne(fetch = FetchType.LAZY), @NoArgsConstructor, @NotBlank |
| bloodType | BloodType | @Column(name = "blood_type", nullable = false), @Column(name = "patient_name"), @Enumerated(EnumType.STRING), @GeneratedValue(strategy = GenerationType.IDENTITY), @Id, @JoinColumn(name = "patient_id"), @ManyToOne(fetch = FetchType.LAZY), @NotBlank, @Positive |
| unitsRequired | Integer | @Column(name = "blood_type", nullable = false), @Column(name = "patient_name"), @Column(name = "units_required"), @Enumerated, @Enumerated(EnumType.STRING), @JoinColumn(name = "patient_id"), @NotBlank, @Positive |
| urgency | Urgency | @Column(name = "blood_type", nullable = false), @Column(name = "patient_name"), @Column(name = "units_required"), @Column(name = "urgency", nullable = false), @Enumerated(EnumType.STRING), @NotBlank, @Positive |
| hospitalName | String | @Column, @Column(name = "blood_type", nullable = false), @Column(name = "hospital_name"), @Column(name = "units_required"), @Column(name = "urgency", nullable = false), @Enumerated(EnumType.STRING), @NotBlank, @Positive |
| hospitalAddress | String | @Column(name = "hospital_address"), @Column(name = "hospital_name"), @Column(name = "units_required"), @Column(name = "urgency", nullable = false), @Enumerated(EnumType.STRING), @NotBlank, @Pattern, @Positive |
| contactNumber | String | @Column, @Column(name = "contact_number"), @Column(name = "hospital_address"), @Column(name = "hospital_name"), @Column(name = "urgency", nullable = false), @Enumerated(EnumType.STRING), @NotBlank, @Pattern(regexp = "\\+?[0-9]{10,15}") |
| medicalReason | String | @Column(name = "contact_number"), @Column(name = "hospital_address"), @Column(name = "hospital_name"), @Column(name = "medical_reason", length = 500), @Enumerated, @NotBlank, @Pattern(regexp = "\\+?[0-9]{10,15}") |
| requiredByDate | LocalDateTime | @Column, @Column(name = "contact_number"), @Column(name = "medical_reason", length = 500), @Column(name = "required_by_date"), @Column(name = "status", nullable = false), @Enumerated(EnumType.STRING), @Future |

