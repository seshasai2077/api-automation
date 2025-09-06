Feature: APi validition

Scenario: Access API with token, source id, and source system
    Given I have a valid OAuth token
    When I call the API with source id "12345" and source system "SYSTEM_ABC"
    Then I should receive a successful response