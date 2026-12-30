
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema, GraphQLError } = require('graphql');

const app = express();
const PORT = 3000;

// GraphQL Schema
const schema = buildSchema(`
    enum SeatClass {
        SLEEPER
        AC_3
        AC_2
    }

    type Train {
        id: ID!
        trainNumber: String!
        name: String!
        source: String!
        destination: String!
        availableSeats: Int!
    }

    type Passenger {
        id: ID!
        name: String!
        age: Int!
        bookings: [Booking!]!
    }

    type Booking {
        pnr: String!
        train: Train!
        passenger: Passenger!
        seatClass: SeatClass!
        status: String!
    }

    input BookingInput {
        trainId: ID!
        passengerId: ID!
        seatClass: SeatClass!
    }

    type Query {
        searchTrains(source: String!, destination: String!): [Train!]!
        bookingByPNR(pnr: String!): Booking
    }

    type Mutation {
        bookTicket(input: BookingInput!): Booking!
        cancelTicket(pnr: String!): Booking!
    }
`);

// Train Records
const trains = [
    {
        id: "1",
        trainNumber: "12001",
        name: "Shatabdi Express",
        source: "Delhi",
        destination: "Lucknow",
        availableSeats: 5
    },
    {
        id: "2",
        trainNumber: "12301",
        name: "Rajdhani Express",
        source: "Delhi",
        destination: "Mumbai",
        availableSeats: 3
    },
    {
        id: "3",
        trainNumber: "12555",
        name: "Gorakhdham Express",
        source: "Delhi",
        destination: "Gorakhpur",
        availableSeats: 4
    }
];

// Passenger Records
const passengers = [
    {
        id: "101",
        name: "Himpari Agarwal",
        age: 20,
        bookings: []
    },
    {
        id: "102",
        name: "Rahul Sharma",
        age: 22,
        bookings: []
    },
    {
        id: "103",
        name: "Priya Singh",
        age: 21,
        bookings: []
    }
];

// Booking Records
const bookings = [];
let nextPNR = 100001;

// Find Train
function getTrain(id) {
    return trains.find(train => train.id === String(id));
}

// Find Passenger
function getPassenger(id) {
    return passengers.find(passenger => passenger.id === String(id));
}

// GraphQL Queries and Mutations
const root = {

    // Search trains by source and destination
    searchTrains: ({ source, destination }) => {
        return trains.filter(train =>
            train.source.toLowerCase() === source.toLowerCase() &&
            train.destination.toLowerCase() === destination.toLowerCase()
        );
    },

    // Search booking using PNR
    bookingByPNR: ({ pnr }) => {
        return bookings.find(booking => booking.pnr === pnr) || null;
    },

    // Book a new ticket
    bookTicket: ({ input }) => {

        const train = getTrain(input.trainId);
        const passenger = getPassenger(input.passengerId);

        if (!train) {
            throw new GraphQLError("Train not found");
        }

        if (!passenger) {
            throw new GraphQLError("Passenger not found");
        }

        if (train.availableSeats <= 0) {
            throw new GraphQLError("No seats available");
        }

        train.availableSeats--;

        const booking = {
            pnr: String(nextPNR++),
            train: train,
            passenger: passenger,
            seatClass: input.seatClass,
            status: "CONFIRMED"
        };

        bookings.push(booking);
        passenger.bookings.push(booking);

        return booking;
    },

    // Cancel an existing ticket
    cancelTicket: ({ pnr }) => {

        const booking = bookings.find(item => item.pnr === pnr);

        if (!booking) {
            throw new GraphQLError("Booking not found");
        }

        if (booking.status === "CANCELLED") {
            throw new GraphQLError("Ticket already cancelled");
        }

        booking.status = "CANCELLED";
        booking.train.availableSeats++;

        return booking;
    }
};

// GraphQL API
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// Start Server
app.listen(PORT, () => {
    console.log("--------------------------------");
    console.log("Railway Ticket Booking API");
    console.log(`Server running on port ${PORT}`);
    console.log(`GraphiQL: http://localhost:${PORT}/graphql`);
    console.log("--------------------------------");
});
