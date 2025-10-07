# Folder Description Under APP
  ## api
    for creating server-side endpoints
  - ### create-order & verify-payment are razorpay endpoint
  ## dashborad
    user dashborad from where the user can signout and refersh their session 
    also they can check their events they registered in and 
    the they can go to /events via view events. Also there is My Profile 
    which will route them to /users/me where they can view profile 
    and can also upgrade their package.
  ## events
    page where all the events are shown along with the btn to enter the event
    if they have paid
    PTR: if you do not see the paynow btn in the event then tumi jolu r baccha
    but if youy are jolu baccha nd still see the pay now. PLS INFORM IMMEDIATELY
  ## individual_payment
    page for non-Jolu baccha where they have an option to register for individual event 
    rather than buying the package. 
    This page is the payments page for indiviudual event.
  ## my-session
  ## organizing_team
  ## payments
    for jolites and as WELL as non-jolites if anyone is intresetd in buying the full 
    pckage they will be redirectd to this page
  - ### this page has two folder
  - Online: for jolites to buy the full package and  non-jolites if they are intrested
    to but full package. Also if someone from non-jolu pays for lets say 2 events(Rs 200 each)
    and suddenly thinks of buying the entire package they will have to pay 600 not 1000
    this page also handles that
  - Offline: Incase situation arises that offline is needed it will be opened
    ## PTR
        For now if someone goes to /payments or /payments/offline 
        they will redirected to /paymnets/online
  ## register
      This page is important here the user will have to authenticate with their G-Mail
      This is necessary to fetch their email and creating a session for them.
      NOTE: They will not be Registered For Sristi just for auth purpose
  ## teams
      a page where only registered user can view this page where they can 
      create, join a team
  ## users
    this page is where the user will resgister themselves for SRISTI after registration
    they (jolu/non-jolu) will be redirected to /users/me where they can buy the package
    or if they are non-jolu they can go to /events and register individually.  
