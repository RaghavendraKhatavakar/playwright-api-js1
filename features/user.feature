Feature: User API

    Scenario: Get user by ID
        Given I have a valid user ID
        When I send a GET request for the user
        Then the response status should be 200
