package com.ravichandra.ems;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.http.converter.json.GsonBuilderUtils;

@SpringBootApplication
public class EmsBackendApplication {

	public static void main(String[] args) {

		SpringApplication.run(EmsBackendApplication.class, args);
		System.out.println("The code is finally running");
	}

}
