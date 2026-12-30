
# Assignment 4 - Railway Ticket Booking GraphQL API

## Objective
Build a Railway Ticket Booking API using Express and GraphQL.

## Technologies Used
- Node.js
- Express.js
- GraphQL
- express-graphql

## Schema Types
1. Train
2. Passenger
3. Booking
4. SeatClass Enum

## Operations

### Queries
- searchTrains(source, destination)
- bookingByPNR(pnr)

### Mutations
- bookTicket(input)
- cancelTicket(pnr)

## Features
- Search trains by route
- Book railway tickets
- Generate unique PNR
- Check seat availability
- Cancel tickets
- Restore available seats

## Run Project
npm install
node server.js

## GraphQL URL
http://localhost:3000/graphql

## Author
Himpari Agarwal
