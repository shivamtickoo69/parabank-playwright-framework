# features/signin.feature
# BDD Feature: User Sign In and Account Balance Verification
#
# This feature covers the sign-in flow and post-login account balance display.

@signin
Feature: User Sign In and Account Balance on ParaBank
  As a registered ParaBank user
  I want to sign in to my account
  So that I can view and manage my bank accounts and balances

  Background:
    Given I am on the ParaBank home page

  @happy-path @end-to-end
  Scenario: TC005 - Register a new user, sign in, and print account balance
    When I click on the "Register" link
    And I fill in the registration form with valid user details
    And I submit the registration form
    Then I should see a successful registration confirmation message
    When I navigate to the ParaBank home page
    And I sign in with the registered user credentials
    Then I should be redirected to the Account Overview page
    And I should see the welcome message on the dashboard
    And the account balance should be printed to the console

  @happy-path
  Scenario: TC006 - Sign in with valid credentials
    Given a registered user account exists
    When I sign in with valid credentials
    Then I should be redirected to the Account Overview page
    And I should see the welcome message on the dashboard

  @negative
  Scenario: TC007 - Sign in fails with incorrect password
    When I sign in with username "testuser" and password "wrongpassword"
    Then I should see an error message indicating invalid credentials

  @negative
  Scenario: TC008 - Sign in fails with empty credentials
    When I sign in with username "" and password ""
    Then I should see an error message indicating invalid credentials
