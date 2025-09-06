Feature: OAuth token retrieval

  Scenario: Retrieve OAuth token
    When I request an OAuth token
    Then I should receive a valid token