const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();

// Define schema
const schema = buildSchema(`
    type Query {
        hello: String
        student: String
    }
`);

// Define resolver
const root = {
    hello: () => "Hello GraphQL!",
    student: () => "Welcome Student"
};

// GraphQL API
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

app.listen(4000, () => {
    console.log("Server running at http://localhost:4000/graphql");
});