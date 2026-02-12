CREATE TABLE admins (
  id int NOT NULL AUTO_INCREMENT,
  nom varchar(255) DEFAULT NULL,
  email varchar(255) DEFAULT NULL,
  pass varchar(255) DEFAULT NULL,
  role varchar(255) DEFAULT NULL,
  PRIMARY KEY (id)
);
