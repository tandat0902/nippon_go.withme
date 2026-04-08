IF EXISTS (SELECT * FROM dbo.sysobjects WHERE id = object_id(N'[dbo].[nip_Comment]') AND OBJECTPROPERTY(id, N'IsUserTable') = 1)
	DROP TABLE [dbo].[nip_Comment]
GO

/*
=========================================================================================================
  Module      : Comment SQL File (nip_Comment.sql)
  *******************************************************************************************************
  Copyright   : Copyright NIP Co.,Ltd. 2026 All Rights Reserved.
=========================================================================================================
*/

CREATE TABLE [dbo].[nip_Comment] (
	[comment_id] [uniqueidentifier] NOT NULL DEFAULT (NEWID()),
	[user_id] [uniqueidentifier] NOT NULL,
	[lesson_id] [uniqueidentifier] NOT NULL,
	[content] [nvarchar] (max) NOT NULL,
	[parent_id] [uniqueidentifier] NULL,
	[date_created] [datetime] DEFAULT (GETDATE())
) ON [PRIMARY]
GO

ALTER TABLE [dbo].[nip_Comment] WITH NOCHECK ADD 
	CONSTRAINT [PK_nip_Comment] PRIMARY KEY CLUSTERED ([comment_id]) ON [PRIMARY]
GO

ALTER TABLE [dbo].[nip_Comment] WITH CHECK ADD 
	CONSTRAINT [FK_nip_Comment_nip_User] FOREIGN KEY([user_id])
	REFERENCES [dbo].[nip_User] ([user_id])
GO

ALTER TABLE [dbo].[nip_Comment] WITH CHECK ADD 
	CONSTRAINT [FK_nip_Comment_nip_Lesson] FOREIGN KEY([lesson_id])
	REFERENCES [dbo].[nip_Lesson] ([lesson_id])
GO

ALTER TABLE [dbo].[nip_Comment] WITH CHECK ADD 
	CONSTRAINT [FK_nip_Comment_nip_Parent] FOREIGN KEY([parent_id])
	REFERENCES [dbo].[nip_Comment] ([comment_id])
GO