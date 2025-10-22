package com.stex.stexplanner.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDate;
import java.util.HashSet;
import java.util.Set;

@Getter
@Setter
@Entity
public class Teacher {

	@Id
	@GeneratedValue(strategy = GenerationType.SEQUENCE)
	@Column(nullable = false)
	@JdbcTypeCode(SqlTypes.INTEGER)
	private Long id;

	@Column(nullable = false)
	private String name;

	@Column(nullable = false)
	private String surname;

	@Column(nullable = false, unique = true)
	private String email;

	@Column(nullable = false)
	private LocalDate birthDate;

	@Column(nullable = false)
	private String address;

	@ManyToMany(mappedBy = "professors")
	private Set<Lesson> teachingLessons = new HashSet<>();
	
	@ManyToOne
	private Sport mainSport;

	@ManyToMany
	private Set<Sport> additionalSports = new HashSet<>();
	
	@OneToMany(mappedBy = "teacher", orphanRemoval = true)
	private Set<TeacherUnavailability> unavailabilities = new HashSet<>();
	
}
