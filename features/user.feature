Feature: User API

    Scenario: Get user by ID
        Given I have a valid user ID
        When I send a GET request for the user
        Then the response status should be 200

    Scenario: Get user by ID and id
        Given I have a valid user ID
        When I send a GET request for the user
        Then the response status should be 200