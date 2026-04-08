IF EXISTS (SELECT * FROM dbo.sysobjects WHERE id = object_id(N'[dbo].[nip_User]') AND OBJECTPROPERTY(id, N'IsUserTable') = 1)
	DROP TABLE [dbo].[nip_User]
GO

/*
=========================================================================================================
  Module      : User SQL File (nip_User.sql)
  *******************************************************************************************************
  Copyright   : Copyright NIP Co.,Ltd. 2026 All Rights Reserved.
=========================================================================================================
*/

CREATE TABLE [dbo].[nip_User] (
	[user_id] [uniqueidentifier] NOT NULL DEFAULT (NEWID()),
	[username] [nvarchar] (50) NOT NULL DEFAULT (N''),
	[email] [nvarchar] (100) NOT NULL DEFAULT (N''),
	[password_hash] [nvarchar] (255) NOT NULL DEFAULT (N''),
	[role] [nvarchar] (20) NOT NULL DEFAULT (N'User'),
	[date_created] [datetime] DEFAULT (GETDATE()),
	[date_changed] [datetime] DEFAULT (GETDATE())
) ON [PRIMARY]
GO

ALTER TABLE [dbo].[nip_User] WITH NOCHECK ADD 
	CONSTRAINT [PK_nip_User] PRIMARY KEY CLUSTERED ([user_id]) ON [PRIMARY]
GO