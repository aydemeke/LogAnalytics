package com.example.log_generator;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
@EnableAsync
public class LogGeneratorApplication {

	public static void main(String[] args) {
		SpringApplication.run(LogGeneratorApplication.class, args);
	}

}
