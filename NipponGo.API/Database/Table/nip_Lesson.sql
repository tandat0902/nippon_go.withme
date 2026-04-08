IF EXISTS (SELECT * FROM dbo.sysobjects WHERE id = object_id(N'[dbo].[nip_Lesson]') AND OBJECTPROPERTY(id, N'IsUserTable') = 1)
	DROP TABLE [dbo].[nip_Lesson]
GO

/*
=========================================================================================================
  Module      : Lesson SQL File (nip_Lesson.sql)
  *******************************************************************************************************
  Copyright   : Copyright NIP Co.,Ltd. 2026 All Rights Reserved.
=========================================================================================================
*/

CREATE TABLE [dbo].[nip_Lesson] (
	[lesson_id] [uniqueidentifier] NOT NULL DEFAULT (NEWID()),
	[level_id] [int] NOT NULL,
	[title] [nvarchar] (200) NOT NULL,
	[summary] [nvarchar] (max) DEFAULT (N''),
	[order_index] [int] DEFAULT (0),
	[is_premium] [bit] DEFAULT (0)
) ON [PRIMARY]
GO

ALTER TABLE [dbo].[nip_Lesson] WITH NOCHECK ADD 
	CONSTRAINT [PK_nip_Lesson] PRIMARY KEY CLUSTERED ([lesson_id]) ON [PRIMARY]
GO

ALTER TABLE [dbo].[nip_Lesson] WITH CHECK ADD 
	CONSTRAINT [FK_nip_Lesson_nip_Level] FOREIGN KEY([level_id])
	REFERENCES [dbo].[nip_Level] ([level_id])
GO