# 1. Architecture Guidelines 

## 1.1 App Name: My Tocus
- MobyNova, I want to start a new React Native project named "My Tocus". Please do initialize the same.
-- 

## 1.2 App Nature
- Simple todo app with no backend 
- All data stores locally in database 
- moduler, reusable UI components 
- TypeScript throught application 
-- 

## Database Tables 
* **Categories:** 
- id integer auto-increament primary-key
- name text not null 
* **Categories Entries:**
1 = Meetings
2 = Events 
3 = Occations 
4 = Important Dates 
* **Priorities:** 
- id integer auto-increament primary-key
- name text not null
* **Priorities Entries:**
1 = Low
2 = Medium 
3 = High 
* **Status:**
- id integer auto-increament primary-key
- name text not null
* **Status Entries:**
1 = Pending
2 = Completed 
100 = Cancelled
* **Todos:**
- id integer auto-increament primary-key
- title text not null
- description text null
- ends_at text  null 
- category_id integer not null refers categories table 
- priority_id integer not null refers priorities table 
- status_id integer not null refers status table
- created_at text not null default system date 
- updated_at text not null default system date 
-- 

## Components (Reusable) 

### Tabs 
1. Four Tabs 
- Home
- New 
- Search 
- Timeline 

### Toasts 
- appears at botom + right corner with close action button 
- [      message    X ]
- do stack if multipel toasts 
- disappears after three seconds
- can use close action button to close it 

### Alert
-------------------------------------------
                Title                   X
-------------------------------------------
|                                         |
|               Message                   |
|                                         |
|                                         |
-------------------------------------------
  No Action        |      Yes Action.     |  
-------------------------------------------

### Dialog
-------------------------------------------
                Title                   X
-------------------------------------------
|                                         |
|              Dialog Body                |
|                                         |
|                                         |
-------------------------------------------
  Cancel Action     |      OK Action.     |  
-------------------------------------------

### Search Bar 
[      Search box           (search action button icon) ]

### Filter Drawer
- Slides right to left 
-------------------------------------------
                Filter                   X -- closes the filter dialog
-------------------------------------------
   [ title/description.              ] [X] -- reset/clear title
   [ Category  drop-down          +  ] [X] -- reset category filter 
   [ Priority  drop-down          +  ] [X] -- reset priority filter 
   [ Status  drop-down            +  ] [X] -- reset status filter 
   [ From Date.                   +  ] [X] -- reset from date filter
   [ To Date.                     +  ] [X] -- reset to date filter

-------------------------------------------
           Clear    |      Apply.         |  
-------------------------------------------
- category drop-down: fills from categories table order by name asc 
- priority drop-down: fills from priorities table order by id asc 
- status drop-down: fills from status table order by id asc 
- from and to date: calendar control
- Clear Action: clears all filters - will explain later on 
- Apply Action: Apply filter - will explain later on

### Todo Entry
1. layout
-------------------------------------------------------
[Action icon] Title
Category 
(Priority) (Status) (Ends At)
-------------------------------------------------------
2. Action Icon
- a circle filled with solid color
- if status is pending then fill with grey color   
- if status is completed then fill with green color   
- if status is cancelled then fill with magento color
3. will discuss about action later on
4. Priority bubble 
- low: yellow, for example ( Low ) with yellow background 
- medium: orange, for example ( Medium ) with orange background  
- high: red, for example ( High ) with red background      
5. Status bubble 
- pending: grey, for example ( Pending ) with grey background   
- completed: green, for example ( Completed ) with green background  
- cancelled: magento, for example ( Cancelled ) with magento background    

### Catgory Entry 
-----------------------------------------------------

 category name                (pending todo counter) 
 
------------------------------------------------------

-- 

## Display Guidelines 

### Ends At display format
1. todo ends_at is optional so applicable if specified 
2. if todo status is pending
- Overdue - orange color bubble - if ends_at is yesterday
- Critical - red color bubble - if ends_at is less than yesterday
- Today - pale yellow color bubble - if  ends_at is today 
- Tomorrow - yellow color bubble - if ends_at is Tomorrow 
- dd/mm/yyyy - blue color bubble - if end_at is later tahn tomorrow 
3. if todo status is completed 
- dd/mm/yyyy - green color bubble
4. if todo status is cancelled 
- dd/mm/yyyy - magento color bubble

### Status 
- Pending: Grey bubble 
- Completed: Green bubble 
- Cancelled: Magento bubble 

--