# features/signup.feature
# BDD Feature: User Registration on ParaBank
#
# This feature covers the account creation (sign up) flow on ParaBank.
# It follows BDD Gherkin syntax with Given/When/Then structure.

@signup
Feature: User Registration on ParaBank
  As a new visitor to ParaBank
  I want to create a new bank account online
  So that I can access ParaBank's banking services

  Background:
    Given I am on the ParaBank home page

  @happy-path
  Scenario: TC001 - Successfully register a new user account with valid details
    When I click on the "Register" link
    And I fill in the registration form with valid user details
    And I submit the registration form
    Then I should see a successful registration confirmation message
    And the confirmation should mention my new username

  @negative
  Scenario: TC002 - Registration fails when all required fields are left empty
    When I click on the "Register" link
    And I submit the registration form without filling any details
    Then I should see validation error messages for required fields

  @negative
  Scenario: TC003 - Registration fails when username already exists
    When I click on the "Register" link
    And I fill in the registration form with an already registered username
    And I submit the registration form
    Then I should see a "username already exists" error message

  @negative
  Scenario: TC004 - Registration fails when password and confirm password do not match
    When I click on the "Register" link
    And I fill in the registration form with mismatched passwords
    And I submit the registration form
    Then I should see a password mismatch validation error
