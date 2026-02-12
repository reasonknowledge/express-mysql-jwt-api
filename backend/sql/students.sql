CREATE TABLE students (
  id bigint NOT NULL AUTO_INCREMENT,
  annee date DEFAULT NULL,
  email varchar(255) DEFAULT NULL,
  filiere varchar(255) DEFAULT NULL,
  nom varchar(255) DEFAULT NULL,
  prenom varchar(255) DEFAULT NULL,
  PRIMARY KEY (id)
);