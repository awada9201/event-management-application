/* ---------- Defining Database & Schema ---------- */

DROP DATABASE IF EXISTS event_management;
CREATE DATABASE event_management;

USE event_management;
DROP TABLE IF EXISTS user_table;
DROP TABLE IF EXISTS organisor;
DROP TABLE IF EXISTS attendee;
DROP TABLE IF EXISTS org_event;
DROP TABLE IF EXISTS ticket_type;
DROP TABLE IF EXISTS booking;

CREATE TABLE user_table (
    username VARCHAR(255) PRIMARY KEY,
    user_password VARCHAR(255) NOT NULL,
    user_role VARCHAR(255) NOT NULL
);

CREATE TABLE attendee (
    attendee_id INT PRIMARY KEY AUTO_INCREMENT,
    attendee_name VARCHAR(255) NOT NULL,
    username VARCHAR(255) NOT NULL,
    FOREIGN KEY (username) REFERENCES user_table(username) ON DELETE CASCADE
);

CREATE TABLE organisor (
    organisor_id INT PRIMARY KEY AUTO_INCREMENT,
    organisor_name VARCHAR(255) NOT NULL,
    organisor_email VARCHAR(255) NOT NULL,
    organisor_phone VARCHAR(255) NOT NULL,
    organisor_description VARCHAR(255) NOT NULL,
    username VARCHAR(255) NOT NULL,
    FOREIGN KEY (username) REFERENCES user_table(username) ON DELETE CASCADE
);

CREATE TABLE org_event (
    event_id INT PRIMARY KEY AUTO_INCREMENT,
    event_title VARCHAR(255) NOT NULL,
    event_short_description VARCHAR(255) NOT NULL,
    event_description VARCHAR(255) NOT NULL,
    event_type VARCHAR(255) NOT NULL,
    event_location VARCHAR(255) NOT NULL,
    event_date DATE NOT NULL,
    event_time TIME NOT NULL
);

CREATE TABLE ticket_type (
    ticket_type_name INT PRIMARY KEY AUTO_INCREMENT,
    ticket_type_price FLOAT NOT NULL,
    ticket_limit INT NOT NULL,
    sales_start_date DATE NOT NULL,
    sales_end_date DATE NOT NULL,
    event_id INT NOT NULL,
    FOREIGN KEY (event_id) REFERENCES org_event(event_id) ON DELETE CASCADE
);

CREATE TABLE booking (
    booking_id INT PRIMARY KEY AUTO_INCREMENT,
    booking_date DATE NOT NULL,
    booking_quantity INT NOT NULL,
    booking_status VARCHAR(255) NOT NULL,
    attendee_id INT NOT NULL,
    event_id INT NOT NULL,
    FOREIGN KEY (attendee_id) REFERENCES attendee(attendee_id) ON DELETE CASCADE,
    FOREIGN KEY (event_id) REFERENCES org_event(event_id) ON DELETE CASCADE
);
